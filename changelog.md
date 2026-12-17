# 更新日志

## 5.8.3
* 修复 一些拼写错误

## 5.8.2
* Harmony UNI_APP_X_TARGET_ARCHS 某些情况下，值被循环嵌套的Bug

## 5.8.1
* Harmony 自动化测试支持通过环境变量显式传递 ArkTS 和 JSVM 运行引擎，覆盖 IDE 和 CLI 入口。

## 5.8.0
* feat: 测试结束后读取JSON测试结果并自动生成HTML测试报告
* feat: 运行测试到harmony，UI设备窗口，支持选择运行引擎（ArkTS | JSVM)

## 5.7.0
* 调整 chrome运行选择窗口

## 5.6.0
* 调整 uni-app (x) 自动化测试相关插件依赖路径

## 5.5.0
* 适配 测试依赖默认设置到电脑APP_DATA目录
* feat: cli 增加自动化测试配置选项，支持调试模式和运行时日志输出
* 移除 废弃的获取测试设备列表的代码
* feat: package.json 修改自动化测试配置，默认使用HBuilderX内置Node运行Jest测试程序

## 5.4.0
* feat: 新增 针对android和harmony，增加环境变量`UNI_APP_X_TARGET_ARCHS`
* feat: extension.js 注释掉自动检查升级功能
* feat: 删除过期的src/lib/ui_webview.js
* feat: 移除过期的fromDilag
* 优化 对uni-app-x项目的判断

## 5.3.1
* feat: 适配HBuilderX 5.31版本
* feat: 增加环境变量 UNI_TEST_LAUNCHER_HARMONY_PATH
* feat: 增加环境变量 UNI_TEST_UNIAPP_EXTENSION_PATH

## 5.3.0
* feat: 增加运行测试到支付宝小程序 mp-alipay
* feat: 优化uni-app-x项目类型的判断

## 5.2.1
* Fix: linux上，hx.extensions.getExtension("launcher") 无法获取到android设备的Bug
* feat: linux，web-chrome运行，增加环境变量PLAYWRIGHT_BROWSERS_PATH

## 5.2.0
* feat: 运行测试前，检查Playwright 浏览器依赖，增强 H5 测试支持
* feat: 读取HBuilderX设置项 node.run.memoryParam，传递给uniapp-cli-vite编译器

## 5.1.0
* feat: 优化端口检查逻辑
* feat: 添加测试报告存储类型配置，支持将自动化测试报告，存储在项目目录

## 5.0.0
* feat: 设备选择UI窗口，增加蒸汽模式配置选项，支持字节码和机器码选择
* feat: hbuilderx cli 添加iOS真机测试支持，更新CLI参数和证书校验功能
* feat: hbuilderx cli 增加蒸汽模式支持，添加vapor_render_target参数，支持bytecode和nativecode
* fix: src/HBuilderXCli.js 增强项目信息获取，添加错误处理和调试日志输出
* fix: 运行测试，选择all，设备选择窗口，小程序复选框的视图重复的Bug

## 4.9.0
* feat: uni-app (x) 运行测试到iOS，增加环境变量UNI_DEVICE_TYPE
* feat: uni-app (x) 运行测试到iOS，支持iOS真机
* feat: HBuilderX cli 运行测试到iOS，支持iOS真机

## 4.8.1
* fix: 4.8.0版本引出的 某些情况下，蒸汽模式环境变量传递错误的Bug

## 4.8.0
* fix: 蒸汽模式，env.js文件，基座路径没有被修改的Bug
* add: 设备选择窗口，记忆蒸汽模式UI选择，在HBuilderX生命周期内，自动填充。

## 4.7.0
* fix:  某些情况下，运行到自定义基座，env.js文件，executablePath值被清空的Bug
* feat: 设备选择窗口，添加蒸汽模式UI.
* feat: cli命令，增加参数vapor，布尔值

## 4.6.1
* 调整 测试依赖判断

## 4.6.0
* 新增 针对测试端口9520占用，添加端口占用处理提示
* 调整 uni-app (x)自动化测试环境依赖检查逻辑，减少不必要的依赖检查
* 调整 测试环境依赖，playwright升级到1.58.1版本，删除puppeteer库
* 调整 package.json 添加 ext-market 标识字段
* 调整 env.js默认模板，h5 headless字段，默认值设置为false

## 4.5.3
* 新增 顶部运行菜单 增加AGENTS.test.md (用于AI可用的自动化测试文件)

## 4.5.2（2026-01-22）
* 新增 运行菜单中增加“运行单条test.js时记录到文件”功能

## 4.5.1
* feat: Add network and proxy status checks for mobile devices and development machines.

## 4.5.0
* Fix src/lib/main.js uniTestPlatformInfo引出的问题
* 新增 菜单 查看更多配置 unitest.moreSettings
* 新增 android | ios | harmony 测试设备选择窗口，增加测试配置项

## 4.3.2
* 优化 ui_vue.vue 当运行测试到android、ios、鸿蒙时，如果设备窗口只有一个设备，则默认选中

## 4.3.1
* 新增 src/HBuilderXCli.js 支持dom2

## 4.3.0
* 修复 4.2.0 因cli调整 引发的一些Bug

## 4.2.0
* 新增 扩展HBuilderX cli uni测试 web用法。示例: `cli uniapp.test web --project <ProjectPath> --browser chrome`
* 调整 uni-app 测试依赖安装提示语（主要为playwright提示）
* 调整 uni-app 设置测试报告默认输出路径

## 4.1.0
* 调整 cli uniapp.test 选项，调整后:
    - 运行到Android: `cli uniapp.test app-android --project <project_path>`
    - 运行到Harmony: `cli uniapp.test app-harmony --project <project_path>`
    - 运行到iOS: `cli uniapp.test app-ios-simulator --project <project_path>`
    - 运行到微信: `cli uniapp.test mp-wexin --project <project_path>`
    - 运行到Chrome: `cli uniapp.test web-chrome --project <project_path>`
    - 运行到Safari: `cli uniapp.test web-safari --project <project_path>`
    - 运行到Firefox: `cli uniapp.test web-firefox --project <project_path>`
* 新增 HBuilderX cli uniapp.test，增加参数 --device_id, 用于指定android、ios、鸿蒙测试设备ID。`cli uniapp.test app-android --project <project_path> --device_id <uuid>`
* 新增 HBuilderX cli uniapp.test，增加参数 --testcaseFile, 用于指定测试用例文件路径。`cli uniapp.test app-android --project <project_path> --testcaseFile <testcaseFile>`

## 4.0.0
* 新增 HBuilderX cli支持运行uni-app (x) 自动化测试. `cli uniapp.test --project <project_path> --platform <platfome_name>`

## 3.3.0
* 调整 针对鸿蒙平台增加一些环境变量

## 3.2.0
* 调整 插件目录结构

## 3.1.2
* 调整 因hx 4.75之后版本废弃API hx.unicloud.getExistsUnicloudAndBindSpace, 改用调用uniCloud插件

## 3.1.1
* 调整 package.json描述

## 3.1.0
* 新增 测试运行到鸿蒙，增加3个环境变量 "UNI_getui_appid", "UNI_harmony_client_id", "UNI_getui_verify_appid"
* 修复 package.json Windows 编辑器右键菜单没有显示鸿蒙入口的Bug
* 调整 src/lib/ui_vue.js 避免hx.vue.defineComponent重复创建

## 3.0.3
* 修复 uni测试设备窗口，鸿蒙设备每次都重新获取，导致每次都需要等待的BUg
* 修复 cmd_devices.py runCmdAsync 当程序路径存在空格，导致无法获取设备的Bug

## 3.0.2
* 修复 上个版本调整，导致当前电脑只有一个设备时，填写env.js android 设备id填写错误的Bug

## 3.0.1
* 修复 在编辑器x.test.js文件，右键菜单，运行到鸿蒙没有反应的Bug

## 3.0.0
* 新增 uni自动化测试支持运行到鸿蒙平台
* 重构 uni测试设备选择窗口UI
* 优化 uni自动化测试，测试依赖升级弹窗，支持忽略升级，不再强制操作
* 优化 node exec执行，传递process.env
* 优化 uni测试设备获取方法。 使用hx.extensions.getExtension替代hx.app.getMobileList
* 优化 uni自动化测试，优化测试依赖判断，减少不必要的判断

## 1.9.0
* 新增 env.js 在env.js中扩展UNI_TEST_CUSTOM_ENV字段，从中读取自定义环境变量，并传递给uniapp自动化测试框架命令行

## 1.8.5
* 新增 读取hx配置项uniappx.kotlin.compiler.memory，传递给uni-app-x自动化测试，解决项目编译内存问题

## 1.8.4
* fixed: 修复不支持支付宝小程序云测试的Bug

## 1.8.3
* 调整 Android设备查找 优先使用设置中自定义的adb路径

## 1.8.2
* 新增 环境变量 HX_CONFIG_ADB_PATH
* 修复 node spawn执行命令，获取命令行输出，使用readline.createInterface解决某些情况下命令行输出出现大量单个字符的Bug

## 1.8.1
* 修复 1.8.0引发的 自动化测试控制台，某些情况下，无法弹出的Bug

## 1.8.0
* 新增 环境变量 UNI_UTS_PLATFORM 用于UTS项目测试
* 修复 自动化测试 log控制台打印日志时，切换到其它控制台，又被自动切回的Bug

## 1.7.3
* 优化 提示语

## 1.7.1
* 调整 选择设备窗口，android设备获取

## 1.7.0
* 新增 uniapp自动化测试 环境变量增加UNI_AUTOMATOR_PORT 当默认端口9520被占用时，自动+1
* 调整 测试配置文件env.js 增加检查

## 1.6.0
* 新增 配置项 hbuilderx-for-uniapp-test.jestNodeType，可以设置使用何种Node运行jest程序（HBuilderX内置Node、操作系统环境变量）
* 修复 windows 某些情况下，控制台结束测试进程，无法结束的Bug

## 1.5.0
* 新增 自动化测试 补充部分Node环境变量

## 1.4.2
* 调整 package.json描述
* 修复 一些小bug

## 1.4.1
* 修复 某些情况下，env.js文件编辑出错的Bug

## 1.4.0
* 优化 env.js文件 以格式化方式写入内容
* 新增 env.js文件 增加is-custom-runtime字段，默认为false。当等于true时，不在自动修改executablePath字段
* 优化 环境检查 控制台提示语

## 1.3.0
* 新增 测试环境变量uniTestProjectName和uniTestPlatformInfo

## 1.2.0
* 修复 1.1.0引出的设备选择窗口无法运行的Bug

## 1.1.0
* 调整 设备选择窗口 增加刷新按钮

## 1.0.1
* 修复 一些小bug

## 1.0.0
* 更新 pages/autotest/uni-目录右键菜单，支持显示菜单：运行当前测试用例
* 更新 控制台日志输出颜色

## 0.3.0
* 优化 终端弹窗提示。非必要不安装终端
* 优化 android设备选择窗口，默认选择第一个
* 修复 某些情况下，android模拟器数据重复的Bug
* 更新 测试环境依赖，增加jest-image-snapshot

## 0.2.2
* 优化 设备选择窗口

## 0.1.4
* 优化 增加参数HX_APP_ROOT，避免同名变量

## 0.1.3.20230116
* 优化 日志输出

## 0.1.2.20230116
* 优化 uni-app uts项目 自动化测试

## 0.1.1.20230116
* 优化 uts插件 不再强制配置gradle和android sdk路径

## 0.1.0.20230116
* 新增 uni-app自动化测试 支持vue3和uts项目

## 0.0.6.20211030
* 优化 uni-app普通项目 自动化测试增加--globalTeardown参数 用于释放端口等资源

## 0.0.5.20211018
* 新增 H5测试支持safari和firefox

## 0.0.4.20210927
* 新增 配置项 支持自定义设置使用何种node版本进行uni-app编译

## 0.0.3.20210803
* 优化 测试运行 手机设备选择窗口UI
* 优化 测试运行 当HBuilderX程序路径包含空格导致测试运行失败，控制台输出提示
* 优化 初始化测试环境之前，检查是否安装终端插件

## 0.0.1.20210723
* 新增 HBuilderX uni-app自动化测试插件

