const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Dashboard.Custom.DprIlRC2.js","./entry_page.js","./Dashboard.EnterpriseViewOnlyPreset.COIyMdHJ.js","./ErrorBoundary.CIlRdJnb.js","./Search.9U2-IxKj.js","./assets/EnterpriseViewOnlyPreset-DlXPX1f5.css","./Dashboard.DataIngestion.98wI8XrD.js","./Search.CfCdZyLk.js","./Dashboard.utils.BW-TPMgp.js","./ArrowBroadUnderbarDown.w8d431s6.js","./Menu.BEvVFtO0.js","./Dashboard.consts.BpCQqH5Z.js","./Dashboard.Overview.DgjaR8Ok.js","./Dashboard.Error.CjgmeL4n.js","./Dashboard.Resource.D1RUL3Xj.js"])))=>i.map(i=>d[i]);
import{r as ke,a4 as qe,a5 as $e,d as Me,a6 as Ne,e as We,g as Ve,i as Ue,j as Be,v as x,a7 as He,k as _,l as Ge,n as i,W as q,O as Fe,t as Je,q as Xe,R as P,_ as j}from"./entry_page.js";import{a as Ke,p as de,E as Qe}from"./ErrorBoundary.CIlRdJnb.js";var F={exports:{}},le;function Ye(){return le||(le=1,(()=>{var o={};o.n=e=>{var a=e&&e.__esModule?()=>e.default:()=>e;return o.d(a,{a}),a},o.d=(e,a)=>{for(var t in a)o.o(a,t)&&!o.o(e,t)&&Object.defineProperty(e,t,{enumerable:!0,get:a[t]})},o.o=(e,a)=>Object.prototype.hasOwnProperty.call(e,a),o.r=e=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};var p={};o.r(p),o.d(p,{Panel:()=>Y,default:()=>je});const l=ke();var s=o.n(l);const I=Ue();var n=o.n(I);const T=Ke();var O=o.n(T);const v=qe();var $=o.n(v);const g=$e(),S=Me(),D=Ne();var ce=o.n(D);const M=We;var J=o.n(M);const X=Ve();var K=J().div.withConfig({displayName:"TabLayoutStyles__StyledPanel",componentId:"lf0quy-0"})([""," ",""],X.mixins.reset("block"),function(e){var a=e.$inset;return a&&(0,M.css)(["padding:",";"],X.variables.spacingLarge)}),_e=J().div.withConfig({displayName:"TabLayoutStyles__Styled",componentId:"lf0quy-1"})(["text-align:center;",""],function(e){var a=e.$layout;return a==="vertical"&&(0,M.css)(["display:flex;& > [role='tablist']{flex:0 0 auto;}& > ","{width:100%;}"],K)}),pe=["children","disabled","elementRef","inset","panelId"];function N(){return N=Object.assign?Object.assign.bind():function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},N.apply(null,arguments)}function ge(e,a){if(e==null)return{};var t,r,d=me(e,a);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)t=u[r],a.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(d[t]=e[t])}return d}function me(e,a){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(a.indexOf(r)!==-1)continue;t[r]=e[r]}return t}var be={children:n().node,count:n().number,disabled:n().bool,elementRef:n().oneOfType([n().func,n().object]),icon:n().node,inset:n().bool,label:n().oneOfType([n().string,n().element]),panelId:n().string.isRequired,tooltip:n().node};function Q(e){var a=e.children;e.disabled;var t=e.elementRef,r=e.inset,d=r===void 0?!0:r,u=e.panelId,m=ge(e,pe);return s().createElement(K,N({$inset:d,"data-test-panel-id":u,"data-test":"panel",ref:t,role:"tabpanel"},ce()(m,["icon","label","tooltip"])),a)}Q.propTypes=be;const Y=Q;var fe=["autoActivate","activePanelId","children","defaultActivePanelId","elementRef","iconPosition","inset","layout","maxTabWidth","onChange"];function E(){return E=Object.assign?Object.assign.bind():function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},E.apply(null,arguments)}function W(e,a){return ye(e)||xe(e,a)||he(e,a)||ve()}function ve(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function he(e,a){if(e){if(typeof e=="string")return Z(e,a);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Z(e,a):void 0}}function Z(e,a){(a==null||a>e.length)&&(a=e.length);for(var t=0,r=Array(a);t<a;t++)r[t]=e[t];return r}function xe(e,a){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var r,d,u,m,h=[],b=!0,y=!1;try{if(u=(t=t.call(e)).next,a===0){if(Object(t)!==t)return;b=!1}else for(;!(b=(r=u.call(t)).done)&&(h.push(r.value),h.length!==a);b=!0);}catch(A){y=!0,d=A}finally{try{if(!b&&t.return!=null&&(m=t.return(),Object(m)!==m))return}finally{if(y)throw d}}return h}}function ye(e){if(Array.isArray(e))return e}function we(e,a){if(e==null)return{};var t,r,d=ze(e,a);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)t=u[r],a.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(d[t]=e[t])}return d}function ze(e,a){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(a.indexOf(r)!==-1)continue;t[r]=e[r]}return t}var Pe={autoActivate:n().bool,activePanelId:n().string,children:n().node,defaultActivePanelId:n().string,elementRef:n().oneOfType([n().func,n().object]),iconPosition:n().oneOf(["above","left"]),inset:n().bool,layout:n().oneOf(["horizontal","vertical"]),maxTabWidth:n().number,onChange:n().func};function V(e){var a=e.autoActivate,t=e.activePanelId,r=e.children,d=e.defaultActivePanelId,u=e.elementRef,m=e.iconPosition,h=e.inset,b=h===void 0?!0:h,y=e.layout,A=y===void 0?"horizontal":y,Ie=e.maxTabWidth,R=e.onChange,Te=we(e,fe),w=$()({componentName:"TabLayout",componentProps:arguments[0],defaultValuePropName:"defaultActivePanelId",valuePropName:"activePanelId"}),Oe=(0,l.useState)(),ee=W(Oe,2),U=ee[0],Se=ee[1],De=(0,l.useState)(w?void 0:d),te=W(De,2),ae=te[0],Ee=te[1],C=(0,l.useMemo)(function(){return w?t:ae},[w,t,ae]),Ae=(0,l.useState)((0,g.createGUID)()),Re=W(Ae,1),B=Re[0],Ce=(0,l.useCallback)(function(L,H){var z=H.selectedTabId;w||Ee(z),R?.(L,{activePanelId:z})},[w,R]),Le=(0,l.useMemo)(function(){var L=null,H=l.Children.toArray(r).filter(l.isValidElement).map(function(z){var c=z.props,re="".concat(B,"-").concat(c.panelId),ne="".concat(B,"-").concat(c.panelId,"-tab");if(c.panelId===C){var G;L=(0,l.cloneElement)(z,{"aria-labelledby":ne,id:re,inset:(G=c.inset)!==null&&G!==void 0?G:b})}var ie={},oe=c["data-title"];return oe!=null&&(ie["data-title"]=oe),s().createElement(O().Tab,E({count:c.count,icon:c.icon,key:c.panelId,label:c.label,tabId:c.panelId,id:ne,ariaControls:re,tooltip:c.tooltip,disabled:c.disabled},ie))});return Se(L),H},[C,r,B,b]);return(0,l.useEffect)(function(){(0,S.isDev)()&&!U&&(0,S.log)("fatal","Invalid 'activePanelId' in 'TabLayout'. 'activePanelId' must match a 'Panel'.")},[U]),s().createElement(_e,E({"data-test-active-panel-id":C,"data-test":"tab-layout",ref:u,$layout:A},Te),s().createElement(O(),{autoActivate:a,activeTabId:C,iconPosition:m,layout:A,maxTabWidth:Ie,onChange:Ce},Le),U)}V.Panel=Y,V.propTypes=Pe;const je=V;F.exports=p})()),F.exports}var Ze=Ye();const ue=Be(Ze),et=He`
    body {
        background-color: ${de({enterprise:{light:x.gray96,dark:x.gray20},prisma:x.backgroundColorSection})};
    }

    #dashboardTable [data-test='tab-bar'] {
        margin-bottom: 15px;

        button {
            min-width: 115px;
        }
    }

    [data-input-id='overview_input'] {
        grid-column: 5 / 5;
        grid-row: 3;
    }

    #overview_main_label_viz {
        grid-column: 1 / span 4;
        grid-row: 3;
        height: fit-content;
    }

    #main_page_description_viz {
        margin-top: 40px;
    }

    #overview_timerange_label_start_viz {
        grid-row: 3;
        margin-top: 28px;
    }

    #overview_timerange_label_end_viz {
        grid-row: 3;
        margin-left: 145px;
        margin-top: 28px;
        display: flex;
    }

    /* data ingestion */

    [data-input-id='data_ingestion_input'] {
        grid-column: 8 / 9;
        grid-row: 2;
    }

    #data_ingestion_description_viz {
        margin-top: 32px;
        width: 600px;
    }

    #data_ingestion_timerange_label_start_viz {
        grid-row: 2;
        margin-top: 12px;
    }

    #data_ingestion_timerange_label_end_viz {
        grid-row: 2;
        margin-left: 145px;
        display: flex;
        margin-top: 12px;
    }

    #data_ingestion_table_viz {
        grid-column: 1 / 9;
        height: 100%;
        max-height: 500px;
        grid-row: 6;
        margin-top: 100px;

        [data-test='viz-waiting-for-input'] {
            min-height: 100px;
        }
    }

    #data_ingestion_data_volume_viz {
        grid-row: 3 / 6;
        margin-top: 20px;
        grid-column: 1 / 5;
    }

    #data_ingestion_events_count_viz {
        grid-row: 3 / 6;
        margin-top: 20px;
        grid-column: 5 / 9;
    }

    #data_ingestion_search {
        grid-row: 6;
        width: 150px;
        grid-column: 1;
        margin-top: 16px;
    }

    #data_ingestion_search_label {
        margin-bottom: 4px;
    }

    [data-input-id='data_ingestion_table_input'] {
        width: 200px;
        margin-left: 150px;
        grid-row: 6;
        grid-column: 1;
        margin-top: 21px;
        [data-test='input-title'] {
            font-size: 14px;
        }
    }

    #switch_hide_no_traffic_wrapper {
        grid-column: 1;
        grid-row: 6;
        width: 200px;
        margin: 32px 350px;
    }

    /* error tab */

    [data-input-id='errors_tab_input'] {
        grid-column: 2;
        grid-row: 1;
    }

    #errors_tab_description_viz {
        grid-column: 1 / 3;
        grid-row: 1;
        height: 20px;
        margin-top: 32px;
        width: 600px;
    }

    #errors_tab_timerange_label_start_viz {
        grid-column: 1;
        grid-row: 1;
        margin-top: 37px;
    }

    #errors_tab_timerange_label_end_viz {
        grid-column: 1;
        grid-row: 1;
        margin-left: 145px;
        display: flex;
        margin-top: 37px;
    }

    [data-test='status-icon-container'] {
        z-index: 1;
    }

    .invisible_before_moving {
        display: none;
    }

    #errors_tab_errors_list_viz {
        margin-top: 8px;
        height: fit-content;
        grid-row: 5;
        grid-column: 1 / 3;
    }

    #errors_tab_errors_count_viz {
        grid-row: 2;
        height: 400px;
        grid-column: 1 / 3;
        margin-top: 16px;
    }

    [data-input-id='errors_type_input'] {
        grid-column: 1;
        grid-row: 4;
    }

    #errors_tab_errors_list_viz div {
        height: fit-content;
    }

    [data-test-panel-id='errorsTabPanel'] [data-test='grid-layout-canvas'] {
        grid-template-columns: 94.5% 5%;
        grid-template-rows: auto auto auto auto auto;
        height: fit-content;
        overflow-x: hidden;
    }

    #errors_tab_label_viz {
        grid-column: 1;
        grid-row: 1;
    }

    /* resource tab */

    #resource_tab_label_viz {
        min-width: 450px;
    }

    [data-input-id='resource_tab_input'] {
        grid-column: 6;
        grid-row: 1;
        margin-top: 32px;
    }

    #resource_tab_description_viz {
        margin-top: 32px;
        width: 600px;
    }

    #resource_tab_timerange_label_start_viz {
        grid-row: 1;
        margin-top: 35px;
    }

    #resource_tab_timerange_label_end_viz {
        grid-row: 1;
        margin-left: 145px;
        display: flex;
        margin-top: 35px;
    }

    #resource_tab_cpu_consumption_viz,
    #resource_tab_memory_consumption_viz {
        grid-row: 2 / 6;
        margin-top: 20px;
        height: 300px;
    }

    /* data ingestion table modal */

    #data_ingestion_modal_dropdown {
        grid-row: 1;
        grid-column: 1;
        align-content: center;
        margin-left: ${x.spacingXSmall};
        width: 160px;
    }

    [data-input-id='data_ingestion_modal_time_window'] {
        grid-row: 1;
        grid-column: 1;
        margin-left: 170px;
    }

    #data_ingestion_dropdown_label {
        margin: 0;
        margin-bottom: 5px;
    }

    #data_ingestion_modal_timerange_label_end_viz {
        margin-left: 145px;
        display: flex;
    }

    /* shared styles for time labels */
    #overview_timerange_label_start_viz,
    #overview_timerange_label_end_viz,
    #data_ingestion_timerange_label_start_viz,
    #data_ingestion_timerange_label_end_viz,
    #errors_tab_timerange_label_start_viz,
    #errors_tab_timerange_label_end_viz,
    #resource_tab_timerange_label_start_viz,
    #resource_tab_timerange_label_end_viz,
    #data_ingestion_modal_timerange_label_start_viz,
    #data_ingestion_modal_timerange_label_end_viz {
        inline-size: fit-content;
        grid-column: 1;
        width: 145px;

        [data-test='majorValue'] {
            font-size: 14px;
            line-height: 14px;
            font-family: 'Splunk Platform Sans', 'Splunk Platform Sans', 'Proxima Nova', Roboto, Droid,
            'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-weight: 400;
            color: var(--muted-text-color);
        }
        [data-test='action-menu-wrapper'] {
            display: none;
        }
    }

    /* shared styles page grid titles */
    #main_page_label_viz,
    #main_page_description_viz,
    #data_ingestion_description_viz,
    #data_ingestion_label_viz,
    #errors_tab_description_viz,
    #resource_tab_description_viz {
        grid-column: 1 / span 4;
        grid-row: 1;
        height: fit-content;
    }

    /* data input shared styles  */
    [data-input-id='overview_input'],
    [data-input-id='data_ingestion_input'],
    [data-input-id='errors_tab_input'],
    [data-input-id='resource_tab_input'] {
        align-content: flex-end;
        place-self: end;

        [data-test='input-container'] {
            display: inline-flex;
            padding: 0;
        }
        /* Time selector */
        [data-test='input-title'] {
            margin: 0px 5px;
            font-size: 14px;
        }
    }

    /* mark between dates  */

    #overview_timerange_label_end_viz::before,
    #data_ingestion_timerange_label_end_viz::before,
    #errors_tab_timerange_label_end_viz::before,
    #resource_tab_timerange_label_end_viz::before,
    #data_ingestion_modal_timerange_label_end_viz::before {
        content: '- ';
        margin: auto;
        color: var(--muted-text-color);
    }

    #errors_tab_errors_list_viz svg[data-test='placeholder-icon'] {
        max-height: 100px;
    }

    [data-test-panel-id='dataIngestionTabPanel'] [data-test='grid-layout-canvas'] {
        grid-template-columns: repeat(8, 12%);
        overflow-x: hidden;
    }

    [data-test-panel-id='dataIngestionModalDefTabPanel'] [data-test='input-layout-container'],
    [data-test-panel-id='dataIngestionModalDefTabPanel'] [data-test='grid-layout-canvas'] {
        background-color: var(--muted-text-color);
        padding: 0px;
        display: grid;
    }

    /* muted color */
    #main_page_description_viz p,
    #data_ingestion_description_viz p,
    #errors_tab_description_viz p {
        color: var(--muted-text-color);
    }

    #data_ingestion_table_viz [data-test='table-container'] > div {
        height: fit-content;
        
        [data-test="scroll-container"] {
            overflow-y: hidden;
        }
    }

    #data_ingestion_table_viz [data-test='table-container'] td:first-child {
        cursor: pointer;
        color: #006eaa !important;
    }

    #data_ingestion_table_viz [data-test='table-container'] td:first-child:hover {
        text-decoration: underline;
    }

    .dropdown_menu_item {
        padding: 6px 16px;
        min-width: 200px;
    }

`,se=P.lazy(()=>j(()=>import("./Dashboard.Custom.DprIlRC2.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)),tt=P.lazy(()=>j(()=>import("./Dashboard.DataIngestion.98wI8XrD.js"),__vite__mapDeps([6,1,2,3,4,5,7,8,9,10,11]),import.meta.url)),at=P.lazy(()=>j(()=>import("./Dashboard.Overview.DgjaR8Ok.js"),__vite__mapDeps([12,1,2,3,4,5,8,9,11]),import.meta.url)),rt=P.lazy(()=>j(()=>import("./Dashboard.Error.CjgmeL4n.js"),__vite__mapDeps([13,1,2,3,4,5,8,9,11]),import.meta.url)),nt=P.lazy(()=>j(()=>import("./Dashboard.Resource.D1RUL3Xj.js"),__vite__mapDeps([14,1,2,3,4,5,8,9]),import.meta.url));function f(o,p,l){fetch(`${Je()}/custom/${o}`).then(s=>s.json()).then(s=>{p&&l(s)}).catch(s=>{console.error("Loading file failed: ",s)})}const it=Xe.div`
    --muted-text-color: ${de({enterprise:{light:x.gray45,dark:x.gray80}})};
`,k=({label:o,panelId:p,children:l})=>i.jsx(ue.Panel,{label:o,panelId:p,children:i.jsx(_.Suspense,{fallback:i.jsx(q,{size:"medium"}),children:l})});function ot(){const[o,p]=_.useState(null),[l,s]=_.useState(null),[I,n]=_.useState(null),[T,O]=_.useState(null),[v,$]=_.useState(null),g=_.useRef(!0);_.useEffect(()=>(f("panels_to_display.json",g.current,D=>{D?.default&&(f("overview_definition.json",g.current,p),f("data_ingestion_tab_definition.json",g.current,s),f("errors_tab_definition.json",g.current,n),f("resources_tab_definition.json",g.current,O)),D?.custom&&f("custom.json",g.current,$)}),()=>{g.current=!1}),[]);const S=Ge();return i.jsxs(Qe,{children:[i.jsx(et,{}),i.jsxs(it,{children:[i.jsx(_.Suspense,{fallback:i.jsx(q,{size:"medium"}),children:i.jsx(at,{dashboardDefinition:o})}),o?i.jsxs(ue,{autoActivate:!0,defaultActivePanelId:"dataIngestionTabPanel",id:"dashboardTable","data-test":"dashboardTable",style:{minHeight:"98vh"},children:[l&&i.jsx(k,{label:"Data ingestion",panelId:"dataIngestionTabPanel",children:i.jsx(tt,{dashboardDefinition:l})}),I&&i.jsx(k,{label:"Errors",panelId:"errorsTabPanel",children:i.jsx(_.Suspense,{fallback:i.jsx(q,{size:"medium"}),children:i.jsx(rt,{dashboardDefinition:I})})}),T&&i.jsx(k,{label:"Resource consumption",panelId:"resourceTabPanel",children:i.jsx(nt,{dashboardDefinition:T})}),v&&i.jsx(k,{label:S.pages.dashboard?.settings?.custom_tab_name||"Custom",panelId:"customTabPanel",children:i.jsx(se,{dashboardDefinition:v})})]}):i.jsx(_.Suspense,{fallback:i.jsx(q,{size:"medium"}),children:i.jsx(se,{dashboardDefinition:v})}),!o&&!v?i.jsx(Fe,{size:"medium","data-testid":"wait-spinner"}):null]})]})}const dt=Object.freeze(Object.defineProperty({__proto__:null,default:ot,loadJson:f},Symbol.toStringTag,{value:"Module"}));export{dt as D,ue as T};
