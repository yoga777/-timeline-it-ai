
export type Category = 'AI Model'|'AI Tools'|'Dev Framework'|'Chip & Hardware'|'Cloud'|'Security'|'Gadget'|'Lainnya';
export const CATEGORIES: Category[] = ['AI Model','AI Tools','Dev Framework','Chip & Hardware','Cloud','Security','Gadget','Lainnya'];
export type EventStatus = 'published'|'pending'|'rejected';
export interface TimelineEvent { id:string; slug:string; date:string; title:string; summary:string; impact:string; category:Category; company:string; sourceName:string; sourceUrl:string; tags:string[]; status:EventStatus; isSeed?:boolean; createdAt:string; updatedAt:string; }
export interface User { id:string; email:string; name:string; passwordHash:string; salt:string; role:'admin'|'user'; createdAt:string; }
export interface AppState { users:User[]; events:TimelineEvent[]; settings:{maintenance:boolean}; seedVersion:number; }
