# UI/UX dizayn hujjati — Yulduz Ta'lim Markazi

Bu hujjat saytning dizayn qarorlarini tushuntiradi (UI/UX kursi uchun).

## 1. Maqsad va auditoriya
- **Maqsad:** o'quvchi va ota-onalarni kurslar bilan tanishtirish va ariza qoldirishga undash.
- **Asosiy auditoriya:** 12–25 yoshdagi o'quvchilar, ularning ota-onalari.
- **Asosiy foydalanuvchi yo'li:** Bosh sahifa → Kurslar → Ro'yxatdan o'tish formasi.

## 2. Axborot arxitekturasi
```
Bosh sahifa
├── Kurslar (filtr + qidiruv)
├── Ustozlar
└── Aloqa / Ro'yxatdan o'tish
```

## 3. Rang palitrasi
| Vazifa | Yorug' | Qorong'u |
|---|---|---|
| Asosiy (brand) | `#4f46e5` | `#818cf8` |
| Urg'u (accent) | `#f59e0b` | `#f59e0b` |
| Fon | `#f8fafc` | `#0b1120` |
| Karta | `#ffffff` | `#131c31` |
| Matn | `#0f172a` | `#f1f5f9` |

Indigo ishonch va bilimni, sariq esa energiya va yulduzni bildiradi. Ranglar CSS o'zgaruvchilarida (`:root`) saqlangan.

## 4. Tipografiya
- Shrift: **Plus Jakarta Sans** (zaxira: system-ui).
- Sarlavhalar `clamp()` bilan ekranga qarab o'lchamini o'zgartiradi.
- Asosiy matn: 16px, qator balandligi 1.65.

## 5. Dizayn tamoyillari
1. **Aniq ierarxiya:** sarlavha → izoh → harakatga chaqiruv (CTA).
2. **Izchillik:** barcha kartalar bir xil radius (16px), soya va hover effektiga ega.
3. **Qulaylik (a11y):** skip-link, `aria-*` atributlar, focus holati, `prefers-reduced-motion` qo'llab-quvvatlanadi.
4. **Mobile-first yondashuv:** grid avtomatik ustunlar soni bilan moslashadi, 860px dan pastda burger menyu.
5. **Qorong'u rejim:** foydalanuvchi tanlovi `localStorage`da saqlanadi.

## 6. Komponentlar
Tugma (primary/outline), karta, teg, chip-filtr, forma maydoni, FAQ (details), statistika bloki, CTA-band, header va footer.

## 7. Breakpointlar
| Kenglik | Xatti-harakat |
|---|---|
| > 860px | To'liq menyu, 2 ustunli hero va forma |
| ≤ 860px | Burger menyu, bir ustunli joylashuv |

## 8. Yaxshilash g'oyalari
- Figma'da wireframe va prototip qo'shish.
- O'quvchi fikrlari uchun slider.
- Formani haqiqiy backend (Formspree yoki Firebase) bilan ulash.
