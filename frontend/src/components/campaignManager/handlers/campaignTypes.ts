import type { CharacterData } from "../../characterManager/handlers/characterTypes";

export interface CampaignData {
  id: string;

  name: string;
  description: string;

  roster: CharacterData[];

  enemyTemplates: EnemyTemplate[]; //Intended to let GMs dump in a CSV of enemy stats to just pick what they need ideally.

  activeSortieId?: string;

  sorties: SortieData[];

  createdAt: string;
}

export interface EnemyTemplate{

}

export interface SortieData{
    id: string;
    
    name: string;
}