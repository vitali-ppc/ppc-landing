// Kampaio Google Ads glossary (kampaio.com/glossary). Brief: Кока/adriaan-dekker/BRIEF-glossary-1312.md
// (owner, 13.12.2026): 10 terms that appear in Kampaio News, one page each, checked against Google's
// own pages. Term texts live in ./glossary-terms/<slug>.ts; this file lists them and ties them to the
// news: the first mention of a term in a news page links to the term (once per news), and every term
// page lists the news that mention it. Both are computed here, so new news link by themselves.
import type { GlossaryTerm } from './glossary-types';
import { newsSorted, type NewsItem, type Rich } from './news';
import merchantCenter from './glossary-terms/merchant-center';
import performanceMax from './glossary-terms/performance-max';
import googleAdsApi from './glossary-terms/google-ads-api';
import aiBrief from './glossary-terms/ai-brief';
import ga4 from './glossary-terms/ga4';
import roas from './glossary-terms/roas';
import targetRoas from './glossary-terms/target-roas';
import smartBidding from './glossary-terms/smart-bidding';
import targetCpa from './glossary-terms/target-cpa';
import aiMax from './glossary-terms/ai-max';
import shoppingAds from './glossary-terms/shopping-ads';
import gclid from './glossary-terms/gclid';
import attributionModeling from './glossary-terms/attribution-modeling';
import conversionTracking from './glossary-terms/conversion-tracking';
import demandGen from './glossary-terms/demand-gen';
import bidStrategy from './glossary-terms/bid-strategy';
import microConversions from './glossary-terms/micro-conversions';
import qualityScore from './glossary-terms/quality-score';
import responsiveSearchAds from './glossary-terms/responsive-search-ads';
import negativeKeywords from './glossary-terms/negative-keywords';
import auctionInsights from './glossary-terms/auction-insights';
import customerMatch from './glossary-terms/customer-match';
import bidAdjustments from './glossary-terms/bid-adjustments';
import mer from './glossary-terms/mer';
import frequencyCapping from './glossary-terms/frequency-capping';
import supplementalFeed from './glossary-terms/supplemental-feed';
import listingGroup from './glossary-terms/listing-group';
import dynamicSearchAds from './glossary-terms/dynamic-search-ads';
import breakEvenRoas from './glossary-terms/break-even-roas';
import valueBasedBidding from './glossary-terms/value-based-bidding';
import enhancedConversions from './glossary-terms/enhanced-conversions';
import impressionShare from './glossary-terms/impression-share';
import searchTermsReport from './glossary-terms/search-terms-report';
import costPerClick from './glossary-terms/cost-per-click';
import clickThroughRate from './glossary-terms/click-through-rate';
import incrementality from './glossary-terms/incrementality';
import merchantCenterDiagnostics from './glossary-terms/merchant-center-diagnostics';
import customerLifetimeValue from './glossary-terms/customer-lifetime-value';
import contributionMargin from './glossary-terms/contribution-margin';
import landingPage from './glossary-terms/landing-page';
import poas from './glossary-terms/poas';
import customLabels from './glossary-terms/custom-labels';
import conversionRate from './glossary-terms/conversion-rate';
import conversionValue from './glossary-terms/conversion-value';
import localAds from './glossary-terms/local-ads';
import keyEvents from './glossary-terms/key-events';
import viewability from './glossary-terms/viewability';
import contextualTargeting from './glossary-terms/contextual-targeting';
import brandExclusions from './glossary-terms/brand-exclusions';
import learningPhase from './glossary-terms/learning-phase';
import bidLandscape from './glossary-terms/bid-landscape';
import newCustomerAcquisition from './glossary-terms/new-customer-acquisition';
import bumperAds from './glossary-terms/bumper-ads';
import viewThroughConversions from './glossary-terms/view-through-conversions';
import textAd from './glossary-terms/text-ad';
import serverSideTagging from './glossary-terms/server-side-tagging';
import adRank from './glossary-terms/ad-rank';
import adFormats from './glossary-terms/ad-formats';
import creativeFatigue from './glossary-terms/creative-fatigue';
import adAuction from './glossary-terms/ad-auction';
import searchThemes from './glossary-terms/search-themes';
import firstPartyData from './glossary-terms/first-party-data';
import enhancedCpc from './glossary-terms/enhanced-cpc';
import assetGroup from './glossary-terms/asset-group';
import activeView from './glossary-terms/active-view';
import maximizeConversions from './glossary-terms/maximize-conversions';
import demographicTargeting from './glossary-terms/demographic-targeting';
import cookielessTracking from './glossary-terms/cookieless-tracking';
import adStrength from './glossary-terms/ad-strength';
import trueviewAds from './glossary-terms/trueview-ads';
import targetImpressionShare from './glossary-terms/target-impression-share';
import sharedBudgets from './glossary-terms/shared-budgets';
import inMarketAudiences from './glossary-terms/in-market-audiences';
import conversionWindow from './glossary-terms/conversion-window';
import conversionLift from './glossary-terms/conversion-lift';
import consentMode from './glossary-terms/consent-mode';
import companionBanner from './glossary-terms/companion-banner';
import audienceExpansion from './glossary-terms/audience-expansion';
import affinityAudiences from './glossary-terms/affinity-audiences';
import adAssets from './glossary-terms/ad-assets';
import smartBiddingExploration from './glossary-terms/smart-bidding-exploration';
import modeledConversions from './glossary-terms/modeled-conversions';
import macroConversions from './glossary-terms/macro-conversions';
import locationTargeting from './glossary-terms/location-targeting';
import incrementalRoas from './glossary-terms/incremental-roas';
import adCustomizers from './glossary-terms/ad-customizers';
import nonSkippableAds from './glossary-terms/non-skippable-ads';
import budgetPacing from './glossary-terms/budget-pacing';
import assistedConversions from './glossary-terms/assisted-conversions';
import uniqueReach from './glossary-terms/unique-reach';
import skippableInStreamAds from './glossary-terms/skippable-in-stream-ads';
import offlineConversionImports from './glossary-terms/offline-conversion-imports';
import customSegments from './glossary-terms/custom-segments';
import topOfPageRate from './glossary-terms/top-of-page-rate';
import audienceSignals from './glossary-terms/audience-signals';
import adRelevance from './glossary-terms/ad-relevance';
import videoActionCampaigns from './glossary-terms/video-action-campaigns';
import searchPartners from './glossary-terms/search-partners';
import portfolioBidStrategy from './glossary-terms/portfolio-bid-strategy';
import feedRules from './glossary-terms/feed-rules';
import conversionValueRules from './glossary-terms/conversion-value-rules';
import campaignStatus from './glossary-terms/campaign-status';
import adRotation from './glossary-terms/ad-rotation';
import seasonalityAdjustments from './glossary-terms/seasonality-adjustments';
import remarketingLists from './glossary-terms/remarketing-lists';
import placementTargeting from './glossary-terms/placement-targeting';
import marginalCpa from './glossary-terms/marginal-cpa';
import keywordMatchTypes from './glossary-terms/keyword-match-types';
import engagedViewConversions from './glossary-terms/engaged-view-conversions';
import dataExclusions from './glossary-terms/data-exclusions';
import crossDeviceConversions from './glossary-terms/cross-device-conversions';
import closeVariants from './glossary-terms/close-variants';
import primarySecondaryConversions from './glossary-terms/primary-secondary-conversions';
import maximizeClicks from './glossary-terms/maximize-clicks';
import assetPerformanceRating from './glossary-terms/asset-performance-rating';
import adEligibility from './glossary-terms/ad-eligibility';
import abTesting from './glossary-terms/ab-testing';
import cpm from './glossary-terms/cpm';
import roi from './glossary-terms/roi';
import impressions from './glossary-terms/impressions';
import ppc from './glossary-terms/ppc';
import searchEngineMarketing from './glossary-terms/search-engine-marketing';
import googleTag from './glossary-terms/google-tag';
import googleTagManager from './glossary-terms/google-tag-manager';
import googleBusinessProfile from './glossary-terms/google-business-profile';
import keywordResearch from './glossary-terms/keyword-research';
import youtubeAds from './glossary-terms/youtube-ads';
import cpv from './glossary-terms/cpv';
import watchTime from './glossary-terms/watch-time';
import managerAccount from './glossary-terms/manager-account';
import googleAdsEditor from './glossary-terms/google-ads-editor';
import gtin from './glossary-terms/gtin';
import serp from './glossary-terms/serp';
import keywordPlanner from './glossary-terms/keyword-planner';
import googleAdsTransparencyCenter from './glossary-terms/google-ads-transparency-center';
import customerAcquisitionCost from './glossary-terms/customer-acquisition-cost';
import deepLinking from './glossary-terms/deep-linking';
import googleAdGrants from './glossary-terms/google-ad-grants';
import priceCompetitiveness from './glossary-terms/price-competitiveness';
import engagementRate from './glossary-terms/engagement-rate';
import storeSales from './glossary-terms/store-sales';
import trackingTemplate from './glossary-terms/tracking-template';
import callTracking from './glossary-terms/call-tracking';
import insightsPage from './glossary-terms/insights-page';
import googleTagGateway from './glossary-terms/google-tag-gateway';
import googleDisplayNetwork from './glossary-terms/google-display-network';
import maximizeConversionValue from './glossary-terms/maximize-conversion-value';
import travelAds from './glossary-terms/travel-ads';
import audienceSegments from './glossary-terms/audience-segments';
import costPerAcquisition from './glossary-terms/cost-per-acquisition';
import storeVisits from './glossary-terms/store-visits';
import productRatings from './glossary-terms/product-ratings';
import adGroup from './glossary-terms/ad-group';
import leadFormAssets from './glossary-terms/lead-form-assets';
import performancePlanner from './glossary-terms/performance-planner';
import locationAssets from './glossary-terms/location-assets';
import priceAssets from './glossary-terms/price-assets';
import brandSafety from './glossary-terms/brand-safety';
import youtubeShortsAds from './glossary-terms/youtube-shorts-ads';
import imageAssets from './glossary-terms/image-assets';
import brandLift from './glossary-terms/brand-lift';
import dailyBudget from './glossary-terms/daily-budget';
import searchNetwork from './glossary-terms/search-network';
import changeHistory from './glossary-terms/change-history';
import googleAdsBilling from './glossary-terms/google-ads-billing';
import invalidClicks from './glossary-terms/invalid-clicks';
import allConversions from './glossary-terms/all-conversions';
import languageTargeting from './glossary-terms/language-targeting';
import responsiveDisplayAds from './glossary-terms/responsive-display-ads';
import promotionAssets from './glossary-terms/promotion-assets';
import googleAdsScripts from './glossary-terms/google-ads-scripts';
import campaignTypes from './glossary-terms/campaign-types';
import structuredSnippets from './glossary-terms/structured-snippets';
import adPreviewAndDiagnosis from './glossary-terms/ad-preview-and-diagnosis';
import dynamicKeywordInsertion from './glossary-terms/dynamic-keyword-insertion';
import manualCpc from './glossary-terms/manual-cpc';
import googleAdsPolicies from './glossary-terms/google-ads-policies';
import freeListings from './glossary-terms/free-listings';
import callAssets from './glossary-terms/call-assets';
import calloutAssets from './glossary-terms/callout-assets';
import advertiserVerification from './glossary-terms/advertiser-verification';
import viewRate from './glossary-terms/view-rate';
import productFeed from './glossary-terms/product-feed';
import displayUrl from './glossary-terms/display-url';
import automatedRules from './glossary-terms/automated-rules';
import smartCampaigns from './glossary-terms/smart-campaigns';
import adScheduling from './glossary-terms/ad-scheduling';
import callAds from './glossary-terms/call-ads';
import targetCpm from './glossary-terms/target-cpm';
import dynamicRemarketing from './glossary-terms/dynamic-remarketing';
import reachPlanner from './glossary-terms/reach-planner';
import conversionGoals from './glossary-terms/conversion-goals';
import finalUrl from './glossary-terms/final-url';
import optimizationScore from './glossary-terms/optimization-score';
import appCampaigns from './glossary-terms/app-campaigns';
import sitelinks from './glossary-terms/sitelinks';
import autoTagging from './glossary-terms/auto-tagging';
import targetingVsObservation from './glossary-terms/targeting-vs-observation';
import audienceManager from './glossary-terms/audience-manager';
import merchantPromotions from './glossary-terms/merchant-promotions';
import headlines from './glossary-terms/headlines';

export type { GlossaryTerm };

export const GLOSSARY_URL = 'https://www.kampaio.com/glossary';
export const GLOSSARY_NAME = 'Google Ads glossary';
/** Day the glossary went live: datePublished of the terms without their own `published`. */
export const GLOSSARY_PUBLISHED = '2026-12-13';

export const glossaryTerms: GlossaryTerm[] = [merchantCenter, performanceMax, googleAdsApi, aiBrief, ga4, roas, targetRoas, smartBidding, targetCpa, aiMax,
  // 25.12.2026, set 1 of BRIEF-glossary-lider-2512.md
  shoppingAds, gclid, attributionModeling, conversionTracking, demandGen, bidStrategy, microConversions, qualityScore,
  // 25.12.2026, set 2 of BRIEF-glossary-lider-2512.md
  responsiveSearchAds, negativeKeywords, auctionInsights, customerMatch, bidAdjustments, mer, frequencyCapping, supplementalFeed,
  // 25.12.2026, set 3 of BRIEF-glossary-lider-2512.md
  listingGroup, dynamicSearchAds, breakEvenRoas, valueBasedBidding, enhancedConversions, impressionShare, searchTermsReport,
  // 26.12.2026, stage 1 of PLAN-glossary-88.md
  costPerClick, clickThroughRate, incrementality, merchantCenterDiagnostics, customerLifetimeValue, contributionMargin, landingPage, poas, customLabels, conversionRate,
  // 26.12.2026, stage 2 of PLAN-glossary-88.md
  conversionValue, localAds, keyEvents, viewability, contextualTargeting, brandExclusions, learningPhase, bidLandscape, newCustomerAcquisition, bumperAds,
  // 26.12.2026, stage 3 of PLAN-glossary-88.md
  viewThroughConversions, textAd, serverSideTagging, adRank, adFormats, creativeFatigue, adAuction, searchThemes, firstPartyData, enhancedCpc,
  // 26.12.2026, stage 4 of PLAN-glossary-88.md
  assetGroup, activeView, maximizeConversions, demographicTargeting, cookielessTracking, adStrength, trueviewAds, targetImpressionShare, sharedBudgets, inMarketAudiences,
  // 26.12.2026, stage 5 of PLAN-glossary-88.md
  conversionWindow, conversionLift, consentMode, companionBanner, audienceExpansion, affinityAudiences, adAssets, smartBiddingExploration, modeledConversions, macroConversions,
  // 26.12.2026, stage 6 of PLAN-glossary-88.md
  locationTargeting, incrementalRoas, adCustomizers, nonSkippableAds, budgetPacing, assistedConversions, uniqueReach, skippableInStreamAds, offlineConversionImports, customSegments,
  // 26.12.2026, stage 7 of PLAN-glossary-88.md
  topOfPageRate, audienceSignals, adRelevance, videoActionCampaigns, searchPartners, portfolioBidStrategy, feedRules, conversionValueRules, campaignStatus, adRotation,
  // 28.12.2026, stages 8 and 9 of PLAN-glossary-88.md
  seasonalityAdjustments, remarketingLists, placementTargeting, marginalCpa, keywordMatchTypes, engagedViewConversions, dataExclusions, crossDeviceConversions, closeVariants, primarySecondaryConversions, maximizeClicks, assetPerformanceRating, adEligibility, abTesting,
  // 28.12.2026, stage 10 of PLAN-glossary-200.md
  cpm, roi, impressions, ppc, searchEngineMarketing, googleTag, googleTagManager, googleBusinessProfile, keywordResearch, youtubeAds,
  // 28.12.2026, stage 11 of PLAN-glossary-200.md
  cpv, watchTime, managerAccount, googleAdsEditor, gtin, serp, keywordPlanner, googleAdsTransparencyCenter, customerAcquisitionCost, deepLinking,
  // 28.12.2026, stage 12 of PLAN-glossary-200.md
  googleAdGrants, priceCompetitiveness, engagementRate, storeSales, trackingTemplate, callTracking, insightsPage, googleTagGateway, googleDisplayNetwork, maximizeConversionValue,
  // 28.12.2026, stage 13 of PLAN-glossary-200.md
  travelAds, audienceSegments, costPerAcquisition, storeVisits, productRatings, adGroup, leadFormAssets, performancePlanner, locationAssets, priceAssets,
  // 28.12.2026, stage 14 of PLAN-glossary-200.md
  brandSafety, youtubeShortsAds, imageAssets, brandLift, dailyBudget, searchNetwork, changeHistory, googleAdsBilling, invalidClicks, allConversions,
  // 28.12.2026, stage 15 of PLAN-glossary-200.md
  languageTargeting, responsiveDisplayAds, promotionAssets, googleAdsScripts, campaignTypes, structuredSnippets, adPreviewAndDiagnosis, dynamicKeywordInsertion, manualCpc, googleAdsPolicies,
  // 28.12.2026, stage 16 of PLAN-glossary-200.md
  freeListings, callAssets, calloutAssets, advertiserVerification, viewRate, productFeed, displayUrl, automatedRules, smartCampaigns, adScheduling,
  // 29.12.2026, stages 17-18 of PLAN-glossary-200.md
  callAds, targetCpm, dynamicRemarketing, reachPlanner, conversionGoals, finalUrl, optimizationScore, appCampaigns, sitelinks, autoTagging, targetingVsObservation, audienceManager, merchantPromotions,
  // 29.12.2026, fills the empty H letter (owner's yes)
  headlines];

/** A to Z by term, ignoring case. */
export const termsSorted = () => [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
export const termBySlug = (slug: string) => glossaryTerms.find((t) => t.slug === slug);
export const termUrl = (t: GlossaryTerm) => `${GLOSSARY_URL}/${t.slug}`;
/** H1: "What is ROAS (return on ad spend)?". The full name goes in brackets only when it spells out an
 *  abbreviation (not "Google Merchant Center" for Merchant Center); a common first word is lowercased,
 *  a proper name ("Google Analytics 4", "AI Max ...") is kept as written. */
export const termHeading = (t: GlossaryTerm) => {
  if (t.heading) return t.heading;
  if (!t.full || t.full.includes(t.term)) return `What is ${t.term}?`;
  const proper = /^Google\b/.test(t.full) || /^.[A-Z]/.test(t.full);
  return `What is ${t.term} (${proper ? t.full : t.full.charAt(0).toLowerCase() + t.full.slice(1)})?`;
};
/** The term as it reads inside a sentence. */
export const termInline = (t: GlossaryTerm) => t.inline ?? t.term;
/** Link to the free automatic check of the term, tagged like startFreeUrl in free-list.ts. */
export const checkUrl = (t: GlossaryTerm) =>
  t.check && `https://dashboard.kampaio.com/${t.check.page}?utm_source=website&utm_medium=glossary&utm_campaign=${t.slug}`;
/** Latest check date over all terms: dateModified of the glossary page. */
export const glossaryModified = () => glossaryTerms.map((t) => t.updated).sort().slice(-1)[0] ?? GLOSSARY_PUBLISHED;

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Whole-word, case-sensitive match of any alias, longest alias first. */
const aliasRe = (t: GlossaryTerm) =>
  new RegExp(`(?<![A-Za-z0-9])(${[...t.aliases].sort((a, b) => b.length - a.length).map(esc).join('|')})(?![A-Za-z0-9])`);

/** Paragraphs of a news page in reading order (the body only: no headings, In short or call to action). */
function newsRichParts(n: NewsItem): Rich[] {
  return [n.lead, ...n.changed.paragraphs, ...(n.changed.bullets ?? []), ...(n.helpGap ? [n.helpGap] : []), ...n.who, ...n.steps.map((s) => s.body), ...n.take];
}

const richText = (r: Rich) => r.map((x) => (typeof x === 'string' ? x : x.label)).join('');

/** News that mention the term anywhere in the title, dek or body, newest first. */
export function newsForTerm(t: GlossaryTerm): NewsItem[] {
  const re = aliasRe(t);
  return newsSorted().filter((n) => re.test([n.title, n.dek, ...newsRichParts(n).map(richText)].join(' ')));
}

/**
 * A copy of the news where the first mention of each glossary term in the body links to its term
 * page, once per news (owner via Koka, 13.12.2026). Text inside existing links is never touched, and
 * terms with longer names go first, so "Target ROAS" links to Target ROAS, not to ROAS.
 */
export function linkGlossaryTerms(n: NewsItem): NewsItem {
  const copy: NewsItem = structuredClone(n);
  const parts = newsRichParts(copy);
  const terms = [...glossaryTerms].sort((a, b) => Math.max(...b.aliases.map((x) => x.length)) - Math.max(...a.aliases.map((x) => x.length)));
  for (const t of terms) {
    const re = new RegExp(aliasRe(t).source, 'g');
    // Longer names of other terms that contain this one ("Target ROAS" for ROAS): a match inside them
    // is not a mention of this term, even when that longer term was already linked earlier.
    const longer = glossaryTerms.filter((o) => o !== t).flatMap((o) => o.aliases).filter((a) => t.aliases.some((x) => a !== x && a.includes(x)));
    const inLonger = (s: string, at: number, len: number) =>
      longer.some((a) => {
        for (let k = s.indexOf(a); k !== -1; k = s.indexOf(a, k + 1)) if (k <= at && at + len <= k + a.length) return true;
        return false;
      });
    outer: for (const r of parts) {
      for (let i = 0; i < r.length; i++) {
        const s = r[i];
        if (typeof s !== 'string') continue;
        re.lastIndex = 0;
        let m: RegExpExecArray | null;
        while ((m = re.exec(s)) && inLonger(s, m.index, m[0].length));
        if (!m) continue;
        const before = s.slice(0, m.index);
        const after = s.slice(m.index + m[0].length);
        r.splice(i, 1, ...[before, { label: m[0], href: `/glossary/${t.slug}` }, after].filter((x) => x !== ''));
        break outer;
      }
    }
  }
  return copy;
}
