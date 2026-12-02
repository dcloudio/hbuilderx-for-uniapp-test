const hx = require("hbuilderx");
const path = require('path');
const os = require('os');

const osName = os.platform();

const { getPluginConfig, uniapp_x_is_vapor, isUniAppX, getHarmonyScriptEngine } = require('../core/core.js');
const projectPath_vapor_mode_cache = {};
const projectPath_vapor_render_target_cache = {};
const projectPath_harmony_script_engine_cache = {};

async function ui_vue(testPlatform, projectPath="") {
    // hx.vue.defineComponent('uniTest', path.resolve(__dirname, "./ui_vue.vue"), false);
    hx.vue.defineComponent('uniTest', path.resolve(__dirname, "./ui_vue.vue"));

    let window_height = 750;
    if (['h5-chrome', 'h5-safari', 'h5-firefox', 'mp-weixin', 'mp-alipay'].includes(testPlatform)) {
        window_height = 320;
    } else if (osName == "win32") {
        window_height = testPlatform == "all" ? 580 : 480;
    } else {
        window_height = testPlatform == "all" ? 780 : 480;
    };

    let subtitle;
    if (['h5-chrome', 'h5-safari', 'h5-firefox', 'mp-weixin', 'mp-alipay'].includes(testPlatform)) {
        subtitle = "选择要测试的浏览器或小程序平台";
    } else {
        subtitle = "选择要测试的手机设备或模拟器";
        // subtitle = osName == 'darwin' ? subtitle + '，ios自动化测试仅支持iOS模拟器。' : subtitle + '，Windows不支持ios自动化测试。';
        subtitle = osName == 'darwin' ? subtitle + '。' : subtitle + '，Windows不支持ios自动化测试。';
        subtitle = subtitle + '<a href="https://uniapp.dcloud.net.cn/tutorial/run/installSimulator.html">如何安装?</a>'
    };

    const footer1 = "<a href=\"https://uniapp.dcloud.net.cn/worktile/auto/hbuilderx-extension\">插件教程</a>";
    const footer2 = "<a href=\"https://uniapp.dcloud.net.cn/worktile/auto/hbuilderx-cli-uniapp-test.html\">使用CLI测试</a>";
    const footer3 = "<a href=\"hbuilderx://requestExtension/hbuilderx-for-uniapp-test/command?id=unitest.moreSettings\">更多插件配置</a>";
    // hx.workspace.gotoConfiguration('hbuilderx-for-uniapp-test.target')
    // hxcommand://hbuilderx-for-uniapp-test
    let footer_text = footer1 + "&nbsp; &nbsp;" + footer2 + "&nbsp; &nbsp;" + footer3;

    // 读取配置项
    let cfg_isDebug = true;
    let cfg_isRuntimeLog = true;
    let cfg_AutomaticModificationTestMatch = true;

    let is_debug = await getPluginConfig("hbuilderx-for-uniapp-test.isDebug");
    if (typeof is_debug === 'boolean') {
        cfg_isDebug = is_debug;
    };
    let is_runtime_log = await getPluginConfig("hbuilderx-for-uniapp-test.isRuntimeLog");
    if (typeof is_runtime_log === 'boolean') {
        cfg_isRuntimeLog = is_runtime_log;
    };
    let is_modify_testMath = await getPluginConfig("hbuilderx-for-uniapp-test.AutomaticModificationTestMatch");
    if (typeof is_modify_testMath === 'boolean') {
        cfg_AutomaticModificationTestMatch = is_modify_testMath;
    };

    const is_uniapp_x_project = await isUniAppX(projectPath);
    console.error("[is_uniapp_x_project]-->", is_uniapp_x_project);

    // 项目是否是蒸汽模式
    let is_show_vapor_ui = false;
    let cfg_uniapp_test_vapor_mode = false;
    let uni_app_x_vapor_render_target = "bytecode";
    let uni_app_x_harmony_script_engine = "ArkTS";

    if (['all', 'harmony'].includes(testPlatform) && projectPath && Object.hasOwn(projectPath_harmony_script_engine_cache, projectPath)) {
        uni_app_x_harmony_script_engine = projectPath_harmony_script_engine_cache[projectPath];
    } else if (['all', 'harmony'].includes(testPlatform) && projectPath) {
        uni_app_x_harmony_script_engine = await getHarmonyScriptEngine(projectPath);
    };

    if (is_uniapp_x_project && projectPath) {
        const is_vapor_project = await uniapp_x_is_vapor(projectPath);
        console.error("[is_vapor_project]-->", is_uniapp_x_project);
        is_show_vapor_ui = is_uniapp_x_project;
        if (Object.hasOwn(projectPath_vapor_mode_cache, projectPath)) {
            cfg_uniapp_test_vapor_mode = projectPath_vapor_mode_cache[projectPath];
        };
        if (Object.hasOwn(projectPath_vapor_render_target_cache, projectPath)) {
            uni_app_x_vapor_render_target = projectPath_vapor_render_target_cache[projectPath];
        };
    };

    let result = await hx.window.showFormDialog({
        title: "uni-app 自动化测试设备选择",
        subtitle: subtitle,
        submitButtonText: "确定(&S)",
        cancelButtonText: "取消(&C)",
        footer: footer_text,
        width: 600,
        height: window_height,
        showModal: false,
        validate: async function(formData) {
            this.showError("");
            let data = formData.uniTest;
            // console.log(formData);
            const that = this;
            return validate_value(data, that);
        },
        onChanged: function (field, value, formData) {
            // console.log("调用changed函数", value);
        },
        formItems: [{
            "type": "vue:uniTest",
            "name": "uniTest",
            "value": {
                "osName": osName,
                "access": testPlatform,
                "is_show_vapor_mode_element": is_show_vapor_ui,
                cfg_uniapp_test_vapor_mode,
                uni_app_x_vapor_render_target,
                uni_app_x_harmony_script_engine,
                h5_chrome: testPlatform == 'h5-chrome',
                h5_firefox: testPlatform == 'h5-firefox',
                h5_safari: testPlatform == 'h5-safari',
                mp_weixin: testPlatform == 'mp-weixin',
                mp_alipay: testPlatform == 'mp-alipay',
                cfg_isDebug,
                cfg_isRuntimeLog,
                cfg_AutomaticModificationTestMatch
            },
            event: {
                showMsg(msg) {
                    hx.window.showInformationMessage(msg);
                }
            }
        }]
    }).then((res)=> {
        let last_data = JSON.parse(JSON.stringify(res.uniTest));
        delete last_data.android_list;
        delete last_data.ios_simulator_list;
        delete last_data.harmony_list;
        return last_data;
    }).catch( error => {
        if (error == "-1") return "-1";
        if (error == undefined) {
            return "noSelected";
        };
        return 'error';
    });
    // console.error("--------->", result);

    // 未选择设备：返回noSelected
    if (result == "noSelected" || result == "-1") {
        return "noSelected";
    };
    if (result == "error") {
        return "error";
    };
    if (projectPath && Object.hasOwn(result, "cfg_uniapp_test_vapor_mode") && typeof result["cfg_uniapp_test_vapor_mode"] === "boolean") {
        projectPath_vapor_mode_cache[projectPath] = result["cfg_uniapp_test_vapor_mode"];
    };
    if (projectPath && Object.hasOwn(result, "uni_app_x_vapor_render_target") && ["bytecode", "nativecode"].includes(result["uni_app_x_vapor_render_target"])) {
        projectPath_vapor_render_target_cache[projectPath] = result["uni_app_x_vapor_render_target"];
    };
    if (['all', 'harmony'].includes(testPlatform) && projectPath && Object.hasOwn(result, "uni_app_x_harmony_script_engine") && ["ArkTS", "JSVM"].includes(result["uni_app_x_harmony_script_engine"])) {
        projectPath_harmony_script_engine_cache[projectPath] = result["uni_app_x_harmony_script_engine"];
    };
    // console.log("-->", result, result["selected_list"]);

    let uiSettings = {};
    let selectedList = [];
    let windows_selected_harmony_list = result["selected_list"]["harmony"];
    let windows_selected_android_list = result["selected_list"]["android"];
    let windows_selected_ios_list = result["selected_list"]["ios"];

    if (windows_selected_ios_list.length > 0) {
        for (let s of windows_selected_ios_list) {
            selectedList.push(`ios:${s}`);
        };
    };
    if (windows_selected_android_list.length > 0) {
        for (let s of windows_selected_android_list) {
            selectedList.push(`android:${s}`);
        };
    };
    if (windows_selected_harmony_list.length > 0) {
        for (let s of windows_selected_harmony_list) {
            selectedList.push(`harmony:${s}`);
        };
    };
    if (result["mp_weixin"]) {
        selectedList.push(`mp:mp-weixin`);
    };
    if (result["mp_alipay"]) {
        selectedList.push(`mp:mp-alipay`);
    };
    if (result["h5_chrome"]) {
        selectedList.push(`h5:h5-chrome`);
    };
    if (result["h5_firefox"]) {
        selectedList.push(`h5:h5-firefox`);
    };
    if (result["h5_safari"]) {
        selectedList.push(`h5:h5-safari`);
    };

    const _cfg_keys = ['cfg_isDebug', 'cfg_isRuntimeLog', 'cfg_AutomaticModificationTestMatch', 'cfg_uniapp_test_vapor_mode', 'uni_app_x_vapor_render_target', 'uni_app_x_harmony_script_engine'];
    _cfg_keys.forEach(key => {
      if (Object.hasOwn(result, key)) {
        uiSettings[key] = result[key];
      }
    });
    // console.error("[selectedList] ->", selectedList);
    // return [], uiSettings;

    return [selectedList, uiSettings];
};

/**
 * @description 校验vue窗口填写的数据
 * @param {Object} data
 * @param {Object} that
 */
function validate_value(data, that) {
   let { access, mp_weixin, mp_alipay, h5_chrome, h5_firefox, h5_safari, selected_list } = data;
   let harmony_list = selected_list["harmony"].length;
   let ios_list = selected_list["ios"].length;
   let android_list = selected_list["android"].length;
   // console.log("===========", access, mp_weixin, h5_chrome, h5_firefox, h5_safari, selected_list);

   if (access == 'all' && !mp_weixin && !mp_alipay && !h5_chrome && !h5_firefox && !h5_safari && harmony_list == 0 && ios_list == 0 && android_list == 0) {
       that.showError("请至少选择一个测试设备");
       return;
   };
   if (access == "android" && android_list == 0) {
       that.showError("请至少选择一个Android测试设备");
       return;
   };
   if (access == "ios" && ios_list == 0) {
       that.showError("请至少选择一个iOS测试设备");
       return;
   };
    if (access == "harmony" && harmony_list == 0) {
        that.showError("请至少选择一个harmony测试设备");
        return;
    };
    if (access == "h5-chrome" && !h5_chrome) {
        that.showError("请勾选 Chrome 浏览器");
        return;
    };
    if (access == "h5-safari" && !h5_safari) {
        that.showError("请勾选 Safari 浏览器");
        return;
    };
    if (access == "h5-firefox" && !h5_firefox) {
        that.showError("请勾选 Firefox 浏览器");
        return;
    };
    if (access == "mp-weixin" && !mp_weixin) {
        that.showError("请勾选微信小程序");
        return;
    };
    if (access == "mp-alipay" && !mp_alipay) {
        that.showError("请勾选支付宝小程序");
        return;
    };
    return true;
};


module.exports = ui_vue;
