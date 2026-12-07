# Cumulative bandwidth and audit scores

Sum of ten route medians, each a separate cold load. Decimal bytes. Shared assets repeat across routes in this sum, so these are not one visitor-session totals. Local Vite transfer sizes differ from compressed Vercel responses.

| Profile | Resource | Baseline bytes | Optimized bytes | Saving |
|---|---|---:|---:|---:|
| mobile | bytes | 8038684 | 3176604 | 4862080 |
| mobile | Script | 1400920 | 867052 | 533868 |
| mobile | Stylesheet | 198250 | 152631 | 45619 |
| mobile | Image | 5242520 | 949315 | 4293205 |
| mobile | Font | 801640 | 801640 | 0 |
| mobile | thirdparty | 466829 | 0 | 466829 |
| desktop | bytes | 8059042 | 3160396 | 4898646 |
| desktop | Script | 1401031 | 867052 | 533979 |
| desktop | Stylesheet | 198250 | 152631 | 45619 |
| desktop | Image | 5262717 | 933107 | 4329610 |
| desktop | Font | 801640 | 801640 | 0 |
| desktop | thirdparty | 472977 | 0 | 472977 |
| slow4g | bytes | 6975722 | 3082836 | 3892886 |
| slow4g | Script | 1400962 | 867052 | 533910 |
| slow4g | Stylesheet | 198250 | 152631 | 45619 |
| slow4g | Image | 4179522 | 855547 | 3323975 |
| slow4g | Font | 801640 | 801640 | 0 |
| slow4g | thirdparty | 466867 | 0 | 466867 |

All 90 optimized runs scored 100 in Accessibility, Best Practices and SEO. Performance ranged from 99 to 100, compared with 92 to 100 in the original build. Slow-4G route median LCP ranged from 894 to 1838 ms in the optimized build. Route-level individual details include FCP, Speed Index, CLS, TBT, main-thread work, request count, initial last response and resource category bytes.