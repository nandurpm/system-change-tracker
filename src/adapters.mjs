/*
 * ============================================================
 * FILE: adapters.mjs
 * PURPOSE: Collects supported platform observations for System Change Tracker and provides explicit safe fallbacks where collection is unavailable.
 * ============================================================
 */

import { readFile } from "node:fs/promises";
import { networkInterfaces, platform, release, arch } from "node:os";
import { normalizeEntries } from "./normalize.mjs";
export async function collectLocal(categories,options={}){const entries=[];if(categories.includes("environment"))for(const [key,value] of Object.entries(process.env))entries.push({category:"environment",key,value});if(categories.includes("network"))for(const [name,items] of Object.entries(networkInterfaces()))entries.push({category:"network",key:`interface.${name}`,value:`${items?.length??0} address record(s)`});if(categories.includes("configuration")){entries.push({category:"configuration",key:"platform",value:platform()});entries.push({category:"configuration",key:"release",value:release()});entries.push({category:"configuration",key:"architecture",value:arch()});try{entries.push({category:"configuration",key:"os-release",value:(await readFile("/etc/os-release","utf8")).split("\n").find(line=>line.startsWith("PRETTY_NAME="))??"not exposed"});}catch{entries.push({category:"configuration",key:"os-release",value:"not exposed"});}}return normalizeEntries(entries,options);}
