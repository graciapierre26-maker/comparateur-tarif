import { INITIAL_PRODUCTS, INITIAL_SUPPLIERS } from '../data/initial-data.js';

const STORAGE_KEY='optiachats-v2';
const now=()=>new Date().toISOString();
const clone=v=>JSON.parse(JSON.stringify(v));
const defaultState=()=>({version:2,products:clone(INITIAL_PRODUCTS),suppliers:clone(INITIAL_SUPPLIERS),orders:[],history:[],audit:[],settings:{currency:'EUR',supplierPenalty:12},session:{mode:'local',role:'admin',user:'Utilisateur local'}});
let state=load();
const listeners=new Set();
function migrate(x){if(!x||x.version!==2)return defaultState();return {...defaultState(),...x,session:{...defaultState().session,...x.session},settings:{...defaultState().settings,...x.settings}}}
function load(){try{return migrate(JSON.parse(localStorage.getItem(STORAGE_KEY)))}catch{return defaultState()}}
function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));listeners.forEach(fn=>fn(state))}
export function getState(){return state}
export function subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn)}
export function update(mutator,{action='Modification',entity='application',details=''}={}){mutator(state);state.audit.unshift({id:crypto.randomUUID(),at:now(),user:state.session.user,action,entity,details});state.audit=state.audit.slice(0,500);persist();return state}
export function setSession(session){state.session={...state.session,...session};persist()}
export function replaceState(next){state=migrate(next);persist()}
export function resetState(){state=defaultState();persist()}
export function exportState(){return JSON.stringify(state,null,2)}
export function productIndex(){return new Map(state.products.map(p=>[p.reference.toUpperCase(),p]))}
export function resolveReference(raw){const ref=String(raw||'').trim().toUpperCase(),exact=state.products.find(p=>p.reference.toUpperCase()===ref);if(exact)return{reference:exact.reference,product:exact,status:'resolved'};const candidates=state.products.filter(p=>p.reference.toUpperCase().startsWith(ref+'/'));if(candidates.length===1)return{reference:candidates[0].reference,product:candidates[0],status:'resolved'};if(candidates.length>1)return{reference:ref,product:null,status:'ambiguous',candidates};return{reference:ref,product:null,status:'unknown',candidates:[]}}
export function uid(prefix='id'){return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}
