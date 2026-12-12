import React from 'react';
import {Buy} from './Buy.jsx';
export default { title:'Library/Buy', component:Buy, args:{count:2} };
export const Ready={};
export const Empty={args:{count:0}};
export const Pending={args:{pending:true}};
