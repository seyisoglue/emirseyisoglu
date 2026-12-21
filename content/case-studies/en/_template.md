---
# ─── VAKA ÇALIŞMASI ŞABLONU ───────────────────────────────────────────
# 1) Bu dosyayı kopyala, adını değiştir (ör. marka-x-konumlandirma.md).
#    Dosya adı sayfa adresi olur: /en/case-studies/marka-x-konumlandirma
# 2) Türkçe sürüm için aynı adla tr/ klasörüne bir kopya koy. Yoksa İngilizcesi gösterilir.
# 3) type: real-company | academic | personal | hypothetical
#    real-company → YALNIZCA kamuya açık kaynaklar. Gizli/kurum içi veri kullanma.
title: "Case title"
summary: "One-sentence executive summary shown on the card."
type: hypothetical
category: "Brand Strategy"        # filtrelerde görünür
company: ""                        # gerçek şirketse adı
date: "2026"
tags: ["Positioning", "STP"]
order: 1                           # küçük = önce
featured: true                     # ana sayfada göster
draft: true                        # false yapınca canlı sitede yayınlanır

# Kullanmak istediğin çerçeveleri doldur; kullanmadıklarını tamamen sil.
# Metinde göstermek istediğin yere <!-- framework:swot --> gibi bir işaret koy.
frameworks:
  swot:
    strengths: ["..."]
    weaknesses: ["..."]
    opportunities: ["..."]
    threats: ["..."]
  pestle:
    political: ["..."]
    economic: ["..."]
    social: ["..."]
    technological: ["..."]
    legal: ["..."]
    environmental: ["..."]
  stp:
    segments:
      - { name: "Segment A", description: "...", target: true }
      - { name: "Segment B", description: "..." }
    targeting: "..."
    positioning: "..."
  fourP:
    product: ["..."]
    price: ["..."]
    place: ["..."]
    promotion: ["..."]
  porter:
    rivalry: { level: high, notes: ["..."] }
    newEntrants: { level: medium, notes: ["..."] }
    substitutes: { level: low, notes: ["..."] }
    buyerPower: { level: medium, notes: ["..."] }
    supplierPower: { level: low, notes: ["..."] }

sources:
  - { title: "Source title", publisher: "Publisher", year: 2025, url: "https://..." }
---

## Executive Summary

## Business Challenge

## Research & Market Context

<!-- framework:pestle -->

## Analytical Framework

<!-- framework:porter -->
<!-- framework:swot -->

## Key Findings

## Strategic Recommendations

<!-- framework:stp -->
<!-- framework:fourP -->

## Expected Impact

## Personal Takeaways
