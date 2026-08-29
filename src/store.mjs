/*
 * ============================================================
 * FILE: store.mjs
 * PURPOSE: Loads, validates, and persists System Change Tracker records in local JSON or SQLite storage.
 * ============================================================
 */

import { DatabaseSync } from "node:sqlite";
export class ChangeStore{constructor(path){this.db=new DatabaseSync(path);this.db.exec("CREATE TABLE IF NOT EXISTS snapshots (id INTEGER PRIMARY KEY AUTOINCREMENT,created_at TEXT NOT NULL,categories TEXT NOT NULL); CREATE TABLE IF NOT EXISTS entries (snapshot_id INTEGER NOT NULL,category TEXT NOT NULL,key TEXT NOT NULL,value TEXT NOT NULL);");}add(entries,categories){const result=this.db.prepare("INSERT INTO snapshots (created_at,categories) VALUES (?,?)").run(new Date().toISOString(),categories.join(","));const snapshotId=Number(result.lastInsertRowid),insert=this.db.prepare("INSERT INTO entries (snapshot_id,category,key,value) VALUES (?,?,?,?)");for(const entry of entries)insert.run(snapshotId,entry.category,entry.key,entry.value);return snapshotId;}list(){return this.db.prepare("SELECT * FROM snapshots ORDER BY id DESC").all();}entries(id){return this.db.prepare("SELECT category,key,value FROM entries WHERE snapshot_id=? ORDER BY category,key").all(id);}close(){this.db.close();}}
