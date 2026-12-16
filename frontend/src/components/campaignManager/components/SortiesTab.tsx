import { useState } from "react";

import type {
  CampaignData,
  SortieData,
} from "../handlers/campaignTypes";

interface Props {
  campaign: CampaignData;
  onUpdate: (campaign: CampaignData) => void;
}

function SortiesTab({
  campaign,
  onUpdate,
}: Props) {
  const [selectedSortieId, setSelectedSortieId] =
    useState<string | null>(
      campaign.activeSortieId ??
        null
    );


  function createSortie() {
    const newSortie: SortieData = {
      id: crypto.randomUUID(),

      name: `Sortie ${
        campaign.sorties.length + 1
      }`,

    };


    onUpdate({
      ...campaign,

      activeSortieId:
        newSortie.id,

      sorties: [
        ...campaign.sorties,
        newSortie,
      ],
    });


    setSelectedSortieId(newSortie.id);
  }


  return (
    <div className="flex min-h-[70vh] border border-cyan-800 bg-(--ah-bgop20)">

      {/* Sortie List */}

      <div className="w-72 border-r border-cyan-800">

        <div className="flex items-center justify-between border-b border-cyan-800 p-3">

          <h2 className="text-xl font-bold">
            Sorties
          </h2>

          <button
            onClick={createSortie}
            className="border border-cyan-100 px-2 py-1 text-sm hover:bg-cyan-900/40"
          >
            + New
          </button>

        </div>


        <div>
          {campaign.sorties.length === 0 && (
            <p className="p-3 text-sm text-gray-400">
              No sorties created.
            </p>
          )}


          {campaign.sorties.map(
            (sortie) => (
              <button
                key={sortie.id}
                onClick={() => {
                  setSelectedSortieId(
                    sortie.id
                  );

                  onUpdate({
                    ...campaign,

                    activeSortieId:
                      sortie.id,
                  });
                }}

                className={`w-full border-b border-cyan-900 p-3 text-left ${
                  selectedSortieId === sortie.id
                    ? "bg-cyan-900/30"
                    : "hover:bg-cyan-900/20"
                }`}
              >

                <div className="font-semibold">
                  {sortie.name}
                </div>
              </button>
            )
          )}
        </div>

      </div>


      {/* Active Sortie */}

      <div className="flex-1 p-5">

      </div>

    </div>
  );
}

export default SortiesTab;