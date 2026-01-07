import React, { useState, useMemo } from 'react';
import { Users, ChevronDown, ChevronRight, Eye } from 'lucide-react';
import { sortClustersByFrequency, getClusterParticipantCount, getCodeParticipantCount, getAllCodesSorted } from '../../utils/taxonomy';
import Modal from '../common/Modal';
import FauxAudio from '../common/FauxAudio';

const TaxonomyExplorer = ({ taxonomyData }) => {
  const [activeCluster, setActiveCluster] = useState(null);
  const [expandedClusters, setExpandedClusters] = useState(new Set());
  const [selectedCode, setSelectedCode] = useState(null);
  const [showAllCodes, setShowAllCodes] = useState(false);

  const sortedClusters = useMemo(() => {
    if (!taxonomyData?.clusters) return [];
    return sortClustersByFrequency(taxonomyData.clusters);
  }, [taxonomyData]);

  const allCodesSorted = useMemo(() => {
    if (!taxonomyData?.clusters) return [];
    return getAllCodesSorted(taxonomyData.clusters);
  }, [taxonomyData]);

  const toggleCluster = (clusterId) => {
    const newExpanded = new Set(expandedClusters);
    if (newExpanded.has(clusterId)) {
      newExpanded.delete(clusterId);
      if (activeCluster === clusterId) {
        setActiveCluster(null);
      }
    } else {
      newExpanded.add(clusterId);
      setActiveCluster(clusterId);
    }
    setExpandedClusters(newExpanded);
  };

  const activeCodes = useMemo(() => {
    if (showAllCodes) {
      return allCodesSorted;
    }
    if (!activeCluster) return [];
    const cluster = sortedClusters.find(c => c.cluster_id === activeCluster);
    return cluster?.codes || [];
  }, [activeCluster, showAllCodes, sortedClusters, allCodesSorted]);

  if (!taxonomyData || !taxonomyData.clusters) return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        {/* Clusters Column */}
        <div className="space-y-3">
          <h3 className="text-lg text-[#1F2933] font-medium mb-4">Clusters</h3>
          
          {/* All Codes Option */}
          <button
            onClick={() => {
              setShowAllCodes(true);
              setActiveCluster(null);
            }}
            className={`w-full text-left p-4 rounded-xl border transition-all ${
              showAllCodes
                ? 'border-[#F24A1D] bg-[#FFF4F0]'
                : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-[#6B7280]" />
                  <span className="text-sm font-medium text-[#1F2933]">All Codes</span>
                </div>
              </div>
              <span className="text-sm text-[#6B7280] tabular-nums">
                {allCodesSorted.length}
              </span>
            </div>
          </button>

          {/* Cluster List */}
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {sortedClusters.map((cluster) => {
              const participantCount = getClusterParticipantCount(cluster);
              const isExpanded = expandedClusters.has(cluster.cluster_id);
              const isActive = activeCluster === cluster.cluster_id;

              return (
                <div key={cluster.cluster_id}>
                  <button
                    onClick={() => {
                      toggleCluster(cluster.cluster_id);
                      setShowAllCodes(false);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      isActive
                        ? 'border-[#F24A1D] bg-[#FFF4F0]'
                        : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {isExpanded ? (
                          <ChevronDown size={16} className="text-[#6B7280] flex-shrink-0" />
                        ) : (
                          <ChevronRight size={16} className="text-[#6B7280] flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1F2933] truncate">
                            {cluster.cluster_name}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                        <Users size={14} className="text-[#6B7280]" />
                        <span className="text-sm text-[#6B7280] tabular-nums">
                          {participantCount}
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Codes Column */}
        <div>
          <h3 className="text-lg text-[#1F2933] font-medium mb-4">
            {showAllCodes ? 'All Codes' : activeCluster ? 'Codes' : 'Select a cluster'}
          </h3>
          
          {activeCodes.length > 0 ? (
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {activeCodes.map((code) => {
                const participantCount = getCodeParticipantCount(code);
                return (
                  <div
                    key={code.code_id}
                    className="group p-4 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#D1D5DB] transition-all cursor-pointer"
                    onClick={() => setSelectedCode(code)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#1F2933] mb-1">
                          {code.code}
                        </p>
                        {code.definition && (
                          <p className="text-xs text-[#6B7280] line-clamp-2">
                            {code.definition}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Users size={14} className="text-[#6B7280]" />
                        <span className="text-sm text-[#6B7280] tabular-nums">
                          {participantCount}
                        </span>
                        <Eye
                          size={14}
                          className="text-[#6B7280] opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center text-[#6B7280]">
              <p className="text-sm">Select a cluster to view codes</p>
            </div>
          )}
        </div>
      </div>

      {/* Code Detail Modal */}
      <Modal
        isOpen={!!selectedCode}
        onClose={() => setSelectedCode(null)}
        title={selectedCode?.code}
        maxWidth="max-w-4xl"
      >
        {selectedCode && (
          <div className="space-y-6">
            {selectedCode.definition && (
              <div>
                <h3 className="text-lg text-[#1F2933] font-medium mb-2">Definition</h3>
                <p className="text-base text-[#6B7280] leading-relaxed">
                  {selectedCode.definition}
                </p>
              </div>
            )}

            {selectedCode.clusterName && (
              <div>
                <h3 className="text-lg text-[#1F2933] font-medium mb-2">Cluster</h3>
                <p className="text-base text-[#6B7280]">
                  {selectedCode.clusterName}
                </p>
              </div>
            )}

            {selectedCode.quotes && selectedCode.quotes.length > 0 && (
              <div>
                <h3 className="text-lg text-[#1F2933] font-medium mb-4">
                  Applications ({selectedCode.quotes.length})
                </h3>
                <div className="space-y-4">
                  {selectedCode.quotes.map((quote, idx) => {
                    const quoteText = quote.utterance_text || quote.quote_text || '';
                    const duration = quote.utterance_timestamp 
                      ? Math.ceil(quote.utterance_timestamp / 1000) 
                      : 30;
                    
                    return (
                      <div key={idx} className="border border-[#E5E7EB] rounded-xl p-4">
                        <FauxAudio
                          quoteText={quoteText}
                          duration={duration}
                        />
                        {quote.reasoning && (
                          <p className="text-xs text-[#6B7280] mt-3 italic leading-relaxed">
                            {quote.reasoning}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TaxonomyExplorer;

