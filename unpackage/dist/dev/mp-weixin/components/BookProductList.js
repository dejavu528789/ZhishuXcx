(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["components/BookProductList"],{

/***/ 405:
/*!***********************************************************************************************!*\
  !*** C:/Users/Administrator/Documents/HBuilderProjects/zhizhu/components/BookProductList.vue ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BookProductList.vue?vue&type=template&id=46a5dcf9&scoped=true& */ 406);
/* harmony import */ var _BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BookProductList.vue?vue&type=script&lang=js& */ 408);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _BookProductList_vue_vue_type_style_index_0_id_46a5dcf9_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BookProductList.vue?vue&type=style&index=0&id=46a5dcf9&scoped=true&lang=css& */ 410);
/* harmony import */ var _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 37);

var renderjs





/* normalize component */

var component = Object(_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "46a5dcf9",
  null,
  false,
  _BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "components/BookProductList.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 406:
/*!******************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Documents/HBuilderProjects/zhizhu/components/BookProductList.vue?vue&type=template&id=46a5dcf9&scoped=true& ***!
  \******************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./BookProductList.vue?vue&type=template&id=46a5dcf9&scoped=true& */ 407);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_template_id_46a5dcf9_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 407:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Documents/HBuilderProjects/zhizhu/components/BookProductList.vue?vue&type=template&id=46a5dcf9&scoped=true& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    uPopup: function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u-popup/u-popup */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u-popup/u-popup")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u-popup/u-popup.vue */ 347))
    },
    uTag: function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u-tag/u-tag */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u-tag/u-tag")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u-tag/u-tag.vue */ 489))
    },
    uButton: function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u-button/u-button */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u-button/u-button")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u-button/u-button.vue */ 497))
    },
    uLoadingIcon: function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u-loading-icon/u-loading-icon */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u-loading-icon/u-loading-icon")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u-loading-icon/u-loading-icon.vue */ 481))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = (
    _vm.isFiltered ? _vm.filteredOnSaleProducts : _vm.displayOnSaleProducts
  ).length
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.popupShow = true
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 408:
/*!************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Documents/HBuilderProjects/zhizhu/components/BookProductList.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./BookProductList.vue?vue&type=script&lang=js& */ 409);
/* harmony import */ var _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 409:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Documents/HBuilderProjects/zhizhu/components/BookProductList.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 32));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 34));
var _toConsumableArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ 18));
var _MemberBookCheck = __webpack_require__(/*! @/components/MemberBookCheck.js */ 218);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
var _default2 = {
  name: 'BookProductList',
  props: {
    // 接收初始数据
    initialOnSaleProducts: {
      type: Array,
      default: function _default() {
        return [];
      }
    },
    initialDisplayOnSaleProducts: {
      type: Array,
      default: function _default() {
        return [];
      }
    },
    initialCompareType: {
      type: String,
      default: 'isbn'
    },
    isbn: {
      type: String,
      default: ''
    },
    bookName: {
      type: String,
      default: ''
    },
    showCompareButton: {
      type: Boolean,
      default: true // 默认显示比价按钮
    },

    showCopyrightButton: {
      type: Boolean,
      default: false
    },
    publisher: {
      type: String,
      default: ''
    },
    author: {
      type: String,
      default: ''
    },
    showFilterButton: {
      type: Boolean,
      default: true
    }
  },
  data: function data() {
    return {
      // 筛选相关
      popupShow: false,
      compareType: this.initialCompareType,
      isLoading: false,
      // 数据相关
      onSaleProducts: this.initialOnSaleProducts,
      displayOnSaleProducts: this.initialDisplayOnSaleProducts,
      filteredOnSaleProducts: [],
      // 筛选选项
      publisherOptions: [],
      authorOptions: [],
      isFiltered: false,
      // 关联映射
      publisherAuthorMap: new Map(),
      authorPublisherMap: new Map(),
      // 添加排序类型
      currentSortType: uni.getStorageSync('sortType') || '7' // 默认按总价排序
    };
  },

  watch: {
    initialOnSaleProducts: {
      handler: function handler(newValue) {
        this.onSaleProducts = newValue;
        this.extractPublishersAndAuthors();
      },
      immediate: true
    },
    initialDisplayOnSaleProducts: {
      handler: function handler(newValue) {
        this.displayOnSaleProducts = newValue;
        this.filteredOnSaleProducts = (0, _toConsumableArray2.default)(newValue);
      },
      immediate: true
    },
    initialCompareType: {
      handler: function handler(newValue) {
        this.compareType = newValue;
      },
      immediate: true
    },
    // 添加对排序类型的监听
    currentSortType: {
      handler: function handler(newSortType) {
        if (this.onSaleProducts && this.onSaleProducts.length > 0) {
          this.sortProducts(newSortType);
        }
      },
      immediate: true
    }
  },
  mounted: function mounted() {
    // 组件挂载时提取出版社和作者信息
    this.extractPublishersAndAuthors();
  },
  methods: {
    setCompareType: function setCompareType(type) {
      this.compareType = type;
    },
    // 打开和关闭筛选弹窗
    open: function open() {
      this.popupShow = true;
    },
    close: function close() {
      this.popupShow = false;
    },
    // 切换比价类型
    switchCompareType: function switchCompareType() {
      var _this = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {
        var canUpload, newType;
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                _context.next = 2;
                return (0, _MemberBookCheck.checkMemberBooksCount)();
              case 2:
                canUpload = _context.sent;
                if (canUpload) {
                  _context.next = 5;
                  break;
                }
                return _context.abrupt("return");
              case 5:
                if (!_this.isLoading) {
                  _context.next = 7;
                  break;
                }
                return _context.abrupt("return");
              case 7:
                _context.prev = 7;
                // 设置加载状态
                _this.isLoading = true;
                newType = _this.compareType === 'isbn' ? 'title' : 'isbn';
                _this.compareType = newType;

                // 发出类型切换事件
                _context.next = 13;
                return _this.$emit('compare-type-change', {
                  type: newType,
                  value: newType === 'isbn' ? _this.isbn : _this.bookName
                });
              case 13:
                _context.next = 19;
                break;
              case 15:
                _context.prev = 15;
                _context.t0 = _context["catch"](7);
                console.error('切换比价类型失败:', _context.t0);

                // 检查是否是重复提交错误
                if (_context.t0.responseData && _context.t0.responseData.code === 500 && _context.t0.responseData.msg === "Repeat submit is not allowed, please try again later") {
                  uni.showToast({
                    title: '操作太频繁，请稍后再试',
                    icon: 'none',
                    duration: 2000
                  });
                } else {
                  uni.showToast({
                    title: '切换失败，请稍后重试',
                    icon: 'none'
                  });
                }
              case 19:
                _context.prev = 19;
                // 延迟关闭加载状态，避免闪烁
                setTimeout(function () {
                  _this.isLoading = false;
                }, 500);
                return _context.finish(19);
              case 22:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, null, [[7, 15, 19, 22]]);
      }))();
    },
    // 提取出版社和作者
    extractPublishersAndAuthors: function extractPublishersAndAuthors() {
      if (!this.onSaleProducts || this.onSaleProducts.length === 0) return;

      // 创建出版社-作者关联映射
      var publisherAuthorMap = new Map();
      var authorPublisherMap = new Map();

      // 遍历商品数据，建立关联关系
      this.onSaleProducts.forEach(function (product) {
        if (product.publisher && product.author) {
          // 添加出版社-作者关联
          if (!publisherAuthorMap.has(product.publisher)) {
            publisherAuthorMap.set(product.publisher, new Set());
          }
          publisherAuthorMap.get(product.publisher).add(product.author);

          // 添加作者-出版社关联
          if (!authorPublisherMap.has(product.author)) {
            authorPublisherMap.set(product.author, new Set());
          }
          authorPublisherMap.get(product.author).add(product.publisher);
        }
      });

      // 保存关联映射
      this.publisherAuthorMap = publisherAuthorMap;
      this.authorPublisherMap = authorPublisherMap;

      // 提取出版社
      var publishers = new Set();
      this.onSaleProducts.forEach(function (product) {
        if (product.publisher) {
          publishers.add(product.publisher);
        }
      });

      // 提取作者
      var authors = new Set();
      this.onSaleProducts.forEach(function (product) {
        if (product.author) {
          authors.add(product.author);
        }
      });

      // 转换为选项数组
      this.publisherOptions = Array.from(publishers).map(function (publisher) {
        return {
          publisher: publisher,
          checked: false,
          visible: true
        };
      });
      this.authorOptions = Array.from(authors).map(function (author) {
        return {
          author: author,
          checked: false,
          visible: true
        };
      });
    },
    // 切换出版社筛选
    togglePublisherFilter: function togglePublisherFilter(index) {
      var _this2 = this;
      // 切换选中状态
      this.publisherOptions[index].checked = !this.publisherOptions[index].checked;

      // 获取所有选中的出版社
      var selectedPublishers = this.publisherOptions.filter(function (item) {
        return item.checked;
      }).map(function (item) {
        return item.publisher;
      });

      // 如果没有选中任何出版社，显示所有作者
      if (selectedPublishers.length === 0) {
        this.authorOptions.forEach(function (item) {
          item.visible = true;
        });
      } else {
        // 获取当前选中的出版社
        var currentPublisher = this.publisherOptions[index].publisher;

        // 如果取消选中，需要重新计算可见的作者
        if (!this.publisherOptions[index].checked) {
          // 重置所有作者的可见性
          this.authorOptions.forEach(function (item) {
            item.visible = false;
          });

          // 根据剩余选中的出版社更新作者可见性
          selectedPublishers.forEach(function (publisher) {
            if (_this2.publisherAuthorMap.has(publisher)) {
              var relatedAuthors = _this2.publisherAuthorMap.get(publisher);
              _this2.authorOptions.forEach(function (item) {
                if (relatedAuthors.has(item.author)) {
                  item.visible = true;
                }
              });
            }
          });
        } else {
          // 如果是新选中，只显示与该出版社相关的作者
          this.authorOptions.forEach(function (item) {
            // 检查该作者是否与当前选中的出版社相关
            if (_this2.publisherAuthorMap.has(currentPublisher)) {
              var relatedAuthors = _this2.publisherAuthorMap.get(currentPublisher);
              item.visible = relatedAuthors.has(item.author);
            } else {
              item.visible = false;
            }
          });
        }
      }

      // 取消选中不可见的作者
      this.authorOptions.forEach(function (item) {
        if (!item.visible) {
          item.checked = false;
        }
      });
    },
    // 切换作者筛选
    toggleAuthorFilter: function toggleAuthorFilter(index) {
      var _this3 = this;
      // 切换选中状态
      this.authorOptions[index].checked = !this.authorOptions[index].checked;

      // 获取所有选中的作者
      var selectedAuthors = this.authorOptions.filter(function (item) {
        return item.checked;
      }).map(function (item) {
        return item.author;
      });

      // 如果没有选中任何作者，显示所有出版社
      if (selectedAuthors.length === 0) {
        this.publisherOptions.forEach(function (item) {
          item.visible = true;
        });
      } else {
        // 获取当前选中的作者
        var currentAuthor = this.authorOptions[index].author;

        // 如果取消选中，需要重新计算可见的出版社
        if (!this.authorOptions[index].checked) {
          // 重置所有出版社的可见性
          this.publisherOptions.forEach(function (item) {
            item.visible = false;
          });

          // 根据剩余选中的作者更新出版社可见性
          selectedAuthors.forEach(function (author) {
            if (_this3.authorPublisherMap.has(author)) {
              var relatedPublishers = _this3.authorPublisherMap.get(author);
              _this3.publisherOptions.forEach(function (item) {
                if (relatedPublishers.has(item.publisher)) {
                  item.visible = true;
                }
              });
            }
          });
        } else {
          // 如果是新选中，只显示与该作者相关的出版社
          this.publisherOptions.forEach(function (item) {
            // 检查该出版社是否与当前选中的作者相关
            if (_this3.authorPublisherMap.has(currentAuthor)) {
              var relatedPublishers = _this3.authorPublisherMap.get(currentAuthor);
              item.visible = relatedPublishers.has(item.publisher);
            } else {
              item.visible = false;
            }
          });
        }
      }

      // 取消选中不可见的出版社
      this.publisherOptions.forEach(function (item) {
        if (!item.visible) {
          item.checked = false;
        }
      });
    },
    // 重置筛选
    resetFilters: function resetFilters() {
      // 重置出版社选项
      this.publisherOptions.forEach(function (item) {
        item.checked = false;
        item.visible = true;
      });

      // 重置作者选项
      this.authorOptions.forEach(function (item) {
        item.checked = false;
        item.visible = true;
      });

      // 重置筛选状态
      this.isFiltered = false;

      // 恢复排序后的数据
      this.filteredOnSaleProducts = (0, _toConsumableArray2.default)(this.displayOnSaleProducts);

      // 关闭弹窗
      this.popupShow = false;

      // 发出重置事件
      this.$emit('filters-reset');
    },
    // 应用筛选
    applyFilters: function applyFilters() {
      // 获取选中的出版社
      var selectedPublishers = this.publisherOptions.filter(function (item) {
        return item.checked;
      }).map(function (item) {
        return item.publisher;
      });

      // 获取选中的作者
      var selectedAuthors = this.authorOptions.filter(function (item) {
        return item.checked;
      }).map(function (item) {
        return item.author;
      });

      // 如果没有选择任何筛选条件，则显示原始数据
      if (selectedPublishers.length === 0 && selectedAuthors.length === 0) {
        this.filteredOnSaleProducts = (0, _toConsumableArray2.default)(this.displayOnSaleProducts);
        this.isFiltered = false;
      } else {
        // 筛选在售商品
        var filteredProducts = this.onSaleProducts.filter(function (product) {
          var matchPublisher = selectedPublishers.length === 0 || product.publisher && selectedPublishers.includes(product.publisher);
          var matchAuthor = selectedAuthors.length === 0 || product.author && selectedAuthors.includes(product.author);
          return matchPublisher && matchAuthor;
        });

        // 对筛选后的结果按总价从低到高排序
        filteredProducts = filteredProducts.sort(function (a, b) {
          var priceA = parseFloat(a.totalPrice) || 0;
          var priceB = parseFloat(b.totalPrice) || 0;
          return priceA - priceB;
        });

        // 只保留前10条数据
        this.filteredOnSaleProducts = filteredProducts.slice(0, 10);
        this.isFiltered = true;
      }

      // 关闭弹窗
      this.popupShow = false;

      // 发出筛选结果事件
      this.$emit('filters-applied', this.filteredOnSaleProducts);
    },
    // 预览图片
    previewImage: function previewImage(currentUrl, productList) {
      // 检查productList是否存在且是数组
      var urls = [];
      if (productList && Array.isArray(productList)) {
        // 提取所有图片 URL
        urls = productList.map(function (item) {
          return item.imageUrl;
        });
      } else {
        // 如果productList不存在或不是数组，则只使用当前URL
        urls = [currentUrl];
      }

      // 确保urls中至少有一个有效的URL
      if (!urls.length || !urls[0]) {
        console.error('没有有效的图片URL可预览');
        return;
      }

      // 调用 UniApp 预览接口，添加长按操作
      uni.previewImage({
        current: currentUrl,
        // 当前显示图片
        urls: urls,
        // 所有图片列表
        longPressActions: {
          itemList: ['保存图片', '分享图片'],
          success: function success(data) {
            console.log('选择了第' + (data.tapIndex + 1) + '个按钮');
          },
          fail: function fail(err) {
            console.log(err.errMsg);
          }
        },
        success: function success() {},
        fail: function fail(err) {
          console.error('预览失败:', err);
        }
      });
    },
    // 修改 updateProducts 方法
    updateProducts: function updateProducts(products) {
      this.onSaleProducts = products;
      this.sortProducts(this.currentSortType);
      this.extractPublishersAndAuthors();
    },
    // 添加更新排序类型的方法
    updateSortType: function updateSortType(sortType) {
      console.log('更新排序类型:', sortType);
      this.currentSortType = sortType;
      // 直接对现有数据进行排序
      if (this.onSaleProducts && this.onSaleProducts.length > 0) {
        this.sortProducts(sortType);
      }
      // 触发父组件重新获取数据
      this.$emit('compare-type-change', {
        type: this.compareType,
        value: this.compareType === 'isbn' ? this.isbn : this.bookName,
        sortType: sortType
      });
    },
    // 修改 sortProducts 方法
    sortProducts: function sortProducts(sortType) {
      console.log("123131231", sortType);
      if (!this.onSaleProducts || this.onSaleProducts.length === 0) return;

      // 根据排序方式选择排序字段
      var sortField = sortType === '5' ? 'bookPrice' : 'totalPrice';

      // 对商品数据按照选择的字段从低到高排序
      var sortedData = (0, _toConsumableArray2.default)(this.onSaleProducts).sort(function (a, b) {
        var priceA = parseFloat(a[sortField]) || 0;
        var priceB = parseFloat(b[sortField]) || 0;
        return priceA - priceB;
      });

      // 只保留前12条数据用于展示
      this.displayOnSaleProducts = sortedData.slice(0, 12);
      this.filteredOnSaleProducts = (0, _toConsumableArray2.default)(this.displayOnSaleProducts);
      this.isFiltered = false;

      // 发出数据更新事件
      this.$emit('products-updated', this.displayOnSaleProducts);
    },
    // 获取当前显示的商品数据
    getCurrentProducts: function getCurrentProducts() {
      return this.isFiltered ? this.filteredOnSaleProducts : this.displayOnSaleProducts;
    },
    // 获取筛选状态
    getFilterStatus: function getFilterStatus() {
      return {
        isFiltered: this.isFiltered,
        selectedPublishers: this.publisherOptions.filter(function (item) {
          return item.checked;
        }).map(function (item) {
          return item.publisher;
        }),
        selectedAuthors: this.authorOptions.filter(function (item) {
          return item.checked;
        }).map(function (item) {
          return item.author;
        })
      };
    },
    // 添加版权页比价方法
    handleCopyrightCompare: function handleCopyrightCompare() {
      var _this4 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                if (!_this4.isLoading) {
                  _context2.next = 2;
                  break;
                }
                return _context2.abrupt("return");
              case 2:
                _context2.prev = 2;
                _this4.isLoading = true;
                // 打印传递参数日志
                console.log('【版权页比价按钮参数】', {
                  bookName: _this4.bookName,
                  publisher: _this4.publisher,
                  author: _this4.author
                });
                // 发出版权页比价事件，传递出版社和作者信息
                _context2.next = 7;
                return _this4.$emit('copyright-compare', {
                  type: 'copyright',
                  bookName: _this4.bookName,
                  publisher: _this4.publisher,
                  author: _this4.author
                });
              case 7:
                _context2.next = 13;
                break;
              case 9:
                _context2.prev = 9;
                _context2.t0 = _context2["catch"](2);
                console.error('版权页比价失败:', _context2.t0);
                uni.showToast({
                  title: '比价失败，请稍后重试',
                  icon: 'none'
                });
              case 13:
                _context2.prev = 13;
                setTimeout(function () {
                  _this4.isLoading = false;
                }, 500);
                return _context2.finish(13);
              case 16:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, null, [[2, 9, 13, 16]]);
      }))();
    }
  }
};
exports.default = _default2;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 410:
/*!********************************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Documents/HBuilderProjects/zhizhu/components/BookProductList.vue?vue&type=style&index=0&id=46a5dcf9&scoped=true&lang=css& ***!
  \********************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_style_index_0_id_46a5dcf9_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../uni-app/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./BookProductList.vue?vue&type=style&index=0&id=46a5dcf9&scoped=true&lang=css& */ 411);
/* harmony import */ var _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_style_index_0_id_46a5dcf9_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_style_index_0_id_46a5dcf9_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_style_index_0_id_46a5dcf9_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _uni_app_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_style_index_0_id_46a5dcf9_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_uni_app_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_BookProductList_vue_vue_type_style_index_0_id_46a5dcf9_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 411:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Documents/HBuilderProjects/zhizhu/components/BookProductList.vue?vue&type=style&index=0&id=46a5dcf9&scoped=true&lang=css& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

}]);
//# sourceMappingURL=../../.sourcemap/mp-weixin/components/BookProductList.js.map
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'components/BookProductList-create-component',
    {
        'components/BookProductList-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('2')['createComponent'](__webpack_require__(405))
        })
    },
    [['components/BookProductList-create-component']]
]);
