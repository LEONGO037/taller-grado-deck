import test from 'node:test';
import assert from 'node:assert/strict';
import {sections,parseRoute,routeFor} from '../src/routing.js';
test('every section can be deep-linked in both modes',()=>{for(const mode of ['presentacion','recorrido'])for(const {index} of sections)assert.deepEqual(parseRoute(routeFor(mode,index)),{mode,index})});
test('navigation stays inside the deck at its boundaries',()=>{assert.equal(parseRoute(routeFor('presentacion',-1)).index,0);assert.equal(parseRoute(routeFor('recorrido',16)).index,15)});
test('unknown routes recover to a valid section',()=>{assert.deepEqual(parseRoute('#/missing/missing'),{mode:'presentacion',index:0});assert.deepEqual(parseRoute(''),{mode:'presentacion',index:0})});
