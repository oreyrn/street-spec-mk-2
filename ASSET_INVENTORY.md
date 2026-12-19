# Street Spec Detailing — Asset Inventory

All 42 supplied files in `/public/assets/aistudio/` audited for format, dimensions, aspect ratio, category, and site placement.

## Incorporated Assets (24 files)

### Brand Identity
| Filename | Dimensions (ratio) | Placement |
|---|---|---|
| `logo-background-removed_a8d02ebe.png` | 1516×581 (2.61:1) | Header wordmark, mobile drawer, footer on `#050607` / `#0E1215` dark ground (`object-contain`) |
| `brand_badb9465.md` | Markdown | Primary design system, palette, typography, copy, and pricing reference |

### Real Customer Vehicles & Finished Work (10 photos)
| Filename | Dimensions (ratio) | Placement |
|---|---|---|
| `detailed-audi-a1-1_466b1ec4.jpg` | 1290×1712 (0.75 / 3:4) | Hero feature visual (plate visible) + Gallery (`Audi A1`) + Video poster |
| `detailed-audi-a1-2_6d759e4a.jpg` | 3086×4096 (0.75 / 3:4) | Gallery (`Audi A1`) + Lightbox |
| `detailed-320d-1_8136e3ef.jpg` | 1080×1185 (0.91) | Gallery (`BMW 320d`) + Lightbox |
| `detailed-320d-2_8c61f98c.jpg` | 1080×1184 (0.91) | Gallery (`BMW 320d`) + Lightbox + Video poster |
| `detailed-320d-3_8523abfe.jpg` | 1080×1184 (0.91) | Gallery (`BMW 320d`) + Lightbox |
| `detailed-320d-4_108718da.jpg` | 1080×1185 (0.91) | Gallery (`BMW 320d`) + Lightbox |
| `detailed-yaris-1_8237f016.jpg` | 3072×4096 (0.75 / 3:4) | Gallery (`Toyota Yaris`) + Lightbox + Video poster |
| `detailed-yaris-2_429413ab.jpg` | 3072×4096 (0.75 / 3:4) | Gallery (`Toyota Yaris`) + Lightbox |
| `detailed-yaris-3_22883215.jpg` | 3072×4096 (0.75 / 3:4) | Gallery (`Toyota Yaris`) + Lightbox + Video poster |
| `detailed-yaris-4_820a387d.jpg` | 3072×4096 (0.75 / 3:4) | Gallery (`Toyota Yaris`) + Lightbox |

### Before & After Headlight Restorations (2 photos)
| Filename | Dimensions (ratio) | Placement |
|---|---|---|
| `headlight-restoration-1_cfe8b0b3.jpg` | 576×576 (1.00 / 1:1) | Gallery (`Headlights`, `object-contain`) + Lightbox |
| `headlight-restoration-2_2c30fdee.jpg` | 600×900 (0.67 / 2:3) | Gallery (`Headlights`, `object-contain`) + Lightbox |

### Product Kit & Service Reference Imagery (4 photos)
| Filename | Dimensions (ratio) | Placement |
|---|---|---|
| `detail-product-used_c43d01ad.jpg` | 3024×4032 (0.75 / 3:4) | "Products on the van" strip inside Services section + Process video poster |
| `paint-correction_55a508ba.jpg` | 736×920 (0.80) | Secondary service reference thumbnail (not hero/gallery) |
| `machine-polishing_b2510393.jpg` | 736×1104 (0.67) | Secondary service reference thumbnail (not hero/gallery) |
| `ceramic-protection-1_7effd3a1.jpg` | 512×342 (1.50) | Secondary service reference thumbnail (not hero/gallery) |

### Video Footage (6 MP4 clips — all 3:4 portrait)
| Filename | Resolution / Duration | Size | Placement |
|---|---|---|---|
| `detail-in-progress-3_8e0533bf.mp4` | 720×960 / 4.9s | 932KB | "How Mobile Works" section — ambient muted loop with pause/play control |
| `detailed-audi-a1-vid_8d5c26ac.mp4` | 720×960 / 17.8s | 2.9MB | Work Reels strip — tap-to-play |
| `detail-in-progress-1_6698e3d6.mp4` | 720×956 / 12.8s | 2.1MB | Work Reels strip — tap-to-play |
| `detail-in-progress-2_a6d6bf67.mp4` | 720×960 / 2.3s | 640KB | Work Reels strip — tap-to-play |
| `detailed-yaris-vid-1_7946350b.mp4` | 720×960 / 7.8s | 1.2MB | Work Reels strip — tap-to-play |
| `detailed-yaris-vid-2_c62dce82.mp4` | 720×960 / 4.4s | 883KB | Work Reels strip — tap-to-play |

## Excluded Assets (18 files) — Used as Source Material Only

| Group | Filenames | Reason Excluded from Direct Embedding |
|---|---|---|
| Instagram Pricelist Slides (11) | `services_8ba6189b.jpg`, `service-1_87df96ec.jpg` through `service-10_5c2c9b33.jpg` | Contain Instagram UI chrome, music tags, and tiny screenshot text; data transcribed accurately into native HTML/CSS spec sheets for legibility and responsiveness. |
| Instagram Booking & Terms Slides (3) | `Booking-details-1_2b90d74c.jpg`, `Booking-details-2_577badab.jpg`, `more-service-details_050c02bf.jpg` | Contain Instagram UI chrome; policies, call-out rules, and booking steps built natively into the Call-Out Estimator, Booking Form, and FAQ sections. |
| Google Review Screenshots (3) | `reviews-1_4eff0a5b.jpg`, `reviews-2_4083ad1f.jpg`, `review-3_b36400f9.jpg` | Per `brand.md`, screenshots expose customer profile photos/full names; genuine quotes were recreated as clean typography with first names only. |
| Extra Stock Image (1) | `ceramic-protection-2_aa0d0ad6.jpg` | Redundant secondary stock image (ceramic coating wipe); `ceramic-protection-1_7effd3a1.jpg` was selected to keep the service-reference strip balanced at 3 items. |
