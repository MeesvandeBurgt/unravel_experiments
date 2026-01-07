import React, { useState } from 'react';
import { ChevronRight, Users, FileText } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Modal from '../common/Modal';
import FauxAudio from '../common/FauxAudio';

const ThemesWithClaims = ({ themes, questionId }) => {
  const [expandedTheme, setExpandedTheme] = useState(null);
  const [expandedClaim, setExpandedClaim] = useState(null);

  if (!themes || themes.length === 0) return null;

  return (
    <div className="space-y-6">
      {themes.map((theme, idx) => (
        <Card
          key={theme.theme_id}
          hover
          className="relative"
          onClick={() => setExpandedTheme(theme)}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl text-[#1F2933] font-medium">
                  {theme.theme_name}
                </h3>
                <Badge variant="primary">
                  {theme.claims?.length || 0} {theme.claims?.length === 1 ? 'claim' : 'claims'}
                </Badge>
              </div>
              <p className="text-base text-[#6B7280] leading-relaxed line-clamp-2 mb-3">
                {theme.theme_description}
              </p>
              <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                <Users size={14} />
                <span>{theme.grounded_in_participants || 'N/A'} participants</span>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="p-2 text-[#6B7280] hover:text-[#1F2933] transition-colors">
                <ChevronRight size={20} />
              </div>
            </div>
          </div>
        </Card>
      ))}

      {/* Theme Detail Modal */}
      <Modal
        isOpen={!!expandedTheme}
        onClose={() => {
          setExpandedTheme(null);
          setExpandedClaim(null);
        }}
        title={expandedTheme?.theme_name}
        maxWidth="max-w-4xl"
      >
        {expandedTheme && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg text-[#1F2933] font-medium mb-2">Description</h3>
              <p className="text-base text-[#6B7280] leading-relaxed">
                {expandedTheme.theme_description}
              </p>
            </div>

            {expandedTheme.design_implications && (
              <div>
                <h3 className="text-lg text-[#1F2933] font-medium mb-2">Design Implications</h3>
                <p className="text-base text-[#6B7280] leading-relaxed">
                  {expandedTheme.design_implications}
                </p>
              </div>
            )}

            <div>
              <h3 className="text-lg text-[#1F2933] font-medium mb-4">Claims</h3>
              <div className="space-y-4">
                {expandedTheme.claims?.map((claim, idx) => (
                  <div
                    key={claim.claim_id}
                    className="border border-[#E5E7EB] rounded-xl p-4 hover:border-[#D1D5DB] transition-colors"
                  >
                    <button
                      onClick={() => setExpandedClaim(expandedClaim === claim.claim_id ? null : claim.claim_id)}
                      className="w-full text-left"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-base text-[#1F2933] font-medium mb-2">
                            {claim.claim}
                          </p>
                          {expandedClaim === claim.claim_id && (
                            <div className="mt-4 space-y-4">
                              {claim.boundary && (
                                <div>
                                  <h4 className="text-sm font-medium text-[#6B7280] mb-1">Boundary Conditions</h4>
                                  <p className="text-sm text-[#6B7280] leading-relaxed">
                                    {claim.boundary}
                                  </p>
                                </div>
                              )}
                              {claim.reasoning && (
                                <div>
                                  <h4 className="text-sm font-medium text-[#6B7280] mb-1">Reasoning</h4>
                                  <p className="text-sm text-[#6B7280] leading-relaxed">
                                    {claim.reasoning}
                                  </p>
                                </div>
                              )}
                              {claim.evidence && (
                                <div className="space-y-3">
                                  <h4 className="text-sm font-medium text-[#6B7280] mb-2">Evidence</h4>
                                  {claim.evidence.anchor_quote && (
                                    <div>
                                      <div className="flex items-center gap-2 mb-2">
                                        <FileText size={14} className="text-[#6B7280]" />
                                        <span className="text-xs font-medium text-[#6B7280]">Anchor Quote</span>
                                      </div>
                                      <FauxAudio
                                        quoteText={claim.evidence.anchor_quote.quote_text}
                                        duration={Math.ceil((claim.evidence.anchor_quote.utterance_timestamp || 0) / 1000)}
                                      />
                                      {claim.evidence.anchor_quote.reasoning && (
                                        <p className="text-xs text-[#6B7280] mt-2 italic">
                                          {claim.evidence.anchor_quote.reasoning}
                                        </p>
                                      )}
                                    </div>
                                  )}
                                  {claim.evidence.reinforcing_quote && (
                                    <div>
                                      <div className="flex items-center gap-2 mb-2">
                                        <FileText size={14} className="text-[#6B7280]" />
                                        <span className="text-xs font-medium text-[#6B7280]">Reinforcing Quote</span>
                                      </div>
                                      <FauxAudio
                                        quoteText={claim.evidence.reinforcing_quote.quote_text}
                                        duration={Math.ceil((claim.evidence.reinforcing_quote.utterance_timestamp || 0) / 1000)}
                                      />
                                      {claim.evidence.reinforcing_quote.reasoning && (
                                        <p className="text-xs text-[#6B7280] mt-2 italic">
                                          {claim.evidence.reinforcing_quote.reasoning}
                                        </p>
                                      )}
                                    </div>
                                  )}
                                  {claim.evidence.contrasting_quote && (
                                    <div>
                                      <div className="flex items-center gap-2 mb-2">
                                        <FileText size={14} className="text-[#6B7280]" />
                                        <span className="text-xs font-medium text-[#6B7280]">Contrasting Quote</span>
                                      </div>
                                      <FauxAudio
                                        quoteText={claim.evidence.contrasting_quote.quote_text}
                                        duration={Math.ceil((claim.evidence.contrasting_quote.utterance_timestamp || 0) / 1000)}
                                      />
                                      {claim.evidence.contrasting_quote.reasoning && (
                                        <p className="text-xs text-[#6B7280] mt-2 italic">
                                          {claim.evidence.contrasting_quote.reasoning}
                                        </p>
                                      )}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        <ChevronRight
                          size={20}
                          className={`text-[#6B7280] transition-transform flex-shrink-0 ${
                            expandedClaim === claim.claim_id ? 'rotate-90' : ''
                          }`}
                        />
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ThemesWithClaims;

