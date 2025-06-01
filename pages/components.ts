/* eslint-disable */
/* tslint:disable */
/* auto-generated vue proxies */
import { defineContainer } from './vue-component-lib/utils';

import type { JSX } from '@govbr-ds/webcomponents/dist/components';

import { defineCustomElement as defineBrAvatar } from '@govbr-ds/webcomponents/dist/components/br-avatar.js';
import { defineCustomElement as defineBrButton } from '@govbr-ds/webcomponents/dist/components/br-button.js';
import { defineCustomElement as defineBrCheckbox } from '@govbr-ds/webcomponents/dist/components/br-checkbox.js';
import { defineCustomElement as defineBrCheckgroup } from '@govbr-ds/webcomponents/dist/components/br-checkgroup.js';
import { defineCustomElement as defineBrDropdown } from '@govbr-ds/webcomponents/dist/components/br-dropdown.js';
import { defineCustomElement as defineBrIcon } from '@govbr-ds/webcomponents/dist/components/br-icon.js';
import { defineCustomElement as defineBrInput } from '@govbr-ds/webcomponents/dist/components/br-input.js';
import { defineCustomElement as defineBrItem } from '@govbr-ds/webcomponents/dist/components/br-item.js';
import { defineCustomElement as defineBrList } from '@govbr-ds/webcomponents/dist/components/br-list.js';
import { defineCustomElement as defineBrLoading } from '@govbr-ds/webcomponents/dist/components/br-loading.js';
import { defineCustomElement as defineBrMessage } from '@govbr-ds/webcomponents/dist/components/br-message.js';
import { defineCustomElement as defineBrRadio } from '@govbr-ds/webcomponents/dist/components/br-radio.js';
import { defineCustomElement as defineBrSelect } from '@govbr-ds/webcomponents/dist/components/br-select.js';
import { defineCustomElement as defineBrSwitch } from '@govbr-ds/webcomponents/dist/components/br-switch.js';
import { defineCustomElement as defineBrTag } from '@govbr-ds/webcomponents/dist/components/br-tag.js';
import { defineCustomElement as defineBrTextarea } from '@govbr-ds/webcomponents/dist/components/br-textarea.js';
import { defineCustomElement as defineBrUpload } from '@govbr-ds/webcomponents/dist/components/br-upload.js';


export const BrAvatar = /*@__PURE__*/ defineContainer<JSX.BrAvatar>('br-avatar', defineBrAvatar, [
  'density',
  'customId',
  'src',
  'alt',
  'isIconic',
  'text',
  'iconWidth',
  'iconHeight',
  'iconMarginTop',
  'disabled'
]);


export const BrButton = /*@__PURE__*/ defineContainer<JSX.BrButton>('br-button', defineBrButton, [
  'colorMode',
  'customId',
  'density',
  'disabled',
  'emphasis',
  'isActive',
  'isLoading',
  'shape',
  'type',
  'value'
]);


export const BrCheckbox = /*@__PURE__*/ defineContainer<JSX.BrCheckbox, JSX.BrCheckbox["checked"]>('br-checkbox', defineBrCheckbox, [
  'indeterminate',
  'checked',
  'customId',
  'disabled',
  'hasHiddenLabel',
  'label',
  'name',
  'state',
  'value',
  'checkedChange',
  'indeterminateChange'
],
'checked', 'checkedChange');


export const BrCheckgroup = /*@__PURE__*/ defineContainer<JSX.BrCheckgroup>('br-checkgroup', defineBrCheckgroup, [
  'label',
  'labelSelecionado',
  'labelDesselecionado',
  'indeterminate',
  'customId'
]);


export const BrDropdown = /*@__PURE__*/ defineContainer<JSX.BrDropdown>('br-dropdown', defineBrDropdown, [
  'isOpen',
  'customId',
  'brDropdownChange'
]);


export const BrIcon = /*@__PURE__*/ defineContainer<JSX.BrIcon>('br-icon', defineBrIcon, [
  'iconName',
  'height',
  'customId',
  'width',
  'cssClasses',
  'isInline',
  'rotate',
  'flip'
]);


export const BrInput = /*@__PURE__*/ defineContainer<JSX.BrInput, JSX.BrInput["value"]>('br-input', defineBrInput, [
  'type',
  'autocomplete',
  'density',
  'disabled',
  'isInline',
  'isHighlight',
  'state',
  'label',
  'customId',
  'name',
  'placeholder',
  'readonly',
  'required',
  'value',
  'helpText',
  'autocorrect',
  'min',
  'max',
  'minlength',
  'maxlength',
  'multiple',
  'pattern',
  'step',
  'valueChange'
],
'value', 'valueChange');


export const BrItem = /*@__PURE__*/ defineContainer<JSX.BrItem>('br-item', defineBrItem, [
  'disabled',
  'customId',
  'isActive',
  'isSelected',
  'isInteractive',
  'href',
  'target',
  'isButton',
  'type',
  'value',
  'density',
  'brDidClick',
  'brDidSelect'
]);


export const BrList = /*@__PURE__*/ defineContainer<JSX.BrList>('br-list', defineBrList, [
  'header',
  'isHorizontal',
  'customId',
  'hideHeaderDivider'
]);


export const BrLoading = /*@__PURE__*/ defineContainer<JSX.BrLoading>('br-loading', defineBrLoading, [
  'isProgress',
  'customId',
  'progressPercent',
  'isMedium',
  'label'
]);


export const BrMessage = /*@__PURE__*/ defineContainer<JSX.BrMessage>('br-message', defineBrMessage, [
  'messageTitle',
  'customId',
  'message',
  'isInline',
  'isClosable',
  'autoRemove',
  'showIcon',
  'isFeedback',
  'state',
  'brDidClose'
]);


export const BrRadio = /*@__PURE__*/ defineContainer<JSX.BrRadio, JSX.BrRadio["checked"]>('br-radio', defineBrRadio, [
  'checked',
  'disabled',
  'state',
  'hasHiddenLabel',
  'customId',
  'name',
  'label',
  'value',
  'checkedChange'
],
'checked', 'checkedChange');


export const BrSelect = /*@__PURE__*/ defineContainer<JSX.BrSelect>('br-select', defineBrSelect, [
  'label',
  'placeholder',
  'isMultiple',
  'options',
  'selectAllLabel',
  'unselectAllLabel',
  'showSearchIcon',
  'isOpen',
  'customId',
  'brDidSelectChange'
]);


export const BrSwitch = /*@__PURE__*/ defineContainer<JSX.BrSwitch, JSX.BrSwitch["checked"]>('br-switch', defineBrSwitch, [
  'disabled',
  'checked',
  'customId',
  'label',
  'labelPosition',
  'labelOn',
  'labelOff',
  'hasIcon',
  'name',
  'value',
  'density',
  'checkedChange'
],
'checked', 'checkedChange');


export const BrTag = /*@__PURE__*/ defineContainer<JSX.BrTag>('br-tag', defineBrTag, [
  'label',
  'iconName',
  'name',
  'multiple',
  'selected',
  'customId',
  'color',
  'density',
  'shape',
  'status',
  'interaction',
  'interactionSelect',
  'disabled',
  'radioSelected'
]);


export const BrTextarea = /*@__PURE__*/ defineContainer<JSX.BrTextarea, JSX.BrTextarea["value"]>('br-textarea', defineBrTextarea, [
  'value',
  'label',
  'placeholder',
  'customId',
  'disabled',
  'maxlength',
  'showCounter',
  'state',
  'density',
  'isInline',
  'valueChange'
],
'value', 'valueChange');


export const BrUpload = /*@__PURE__*/ defineContainer<JSX.BrUpload>('br-upload', defineBrUpload, [
  'accept',
  'label',
  'disabled',
  'state',
  'multiple'
]);

