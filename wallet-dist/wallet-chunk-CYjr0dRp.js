import{a as e,t,u as n}from"./wallet-chunk-BqKoPqzT.js";import{l as r,s as i}from"./wallet-chunk-ytq5JDpB.js";import{n as a,o}from"./wallet-chunk-ByzxQMr6.js";import"./wallet-chunk-DjEIw7HN.js";var s=n`
  :host {
    position: relative;
    display: inline-block;
    width: 100%;
  }
`,c=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},l=class extends t{constructor(){super(...arguments),this.disabled=!1}render(){return e`
      <wui-input-text
        type="email"
        placeholder="Email"
        icon="mail"
        size="lg"
        .disabled=${this.disabled}
        .value=${this.value}
        data-testid="wui-email-input"
        tabIdx=${i(this.tabIdx)}
      ></wui-input-text>
      ${this.templateError()}
    `}templateError(){return this.errorMessage?e`<wui-text variant="sm-regular" color="error">${this.errorMessage}</wui-text>`:null}};l.styles=[o,s],c([r()],l.prototype,`errorMessage`,void 0),c([r({type:Boolean})],l.prototype,`disabled`,void 0),c([r()],l.prototype,`value`,void 0),c([r()],l.prototype,`tabIdx`,void 0),l=c([a(`wui-email-input`)],l);