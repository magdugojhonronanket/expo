# BoundaryLog

Mobile app para sa pag-manage sa boundary (arkila) sa mga tricycle drivers ug operators.

## Struktura

| Folder | Gamit |
|---|---|
| `boundarylog-mobile-app` | Ang mobile app (React Native + Expo) |
| `boundarylog-mobile-api` | Ang PHP API + MySQL database |

Ang app mo-fetch sa API gamit ang `API_URL` sa `src/config.ts`.

---

## Pag-start ug Login (`src/app/index.tsx`)

1. Inig-open, mo-check ang app kung naa nay `token` ug `user` sa phone storage.
2. Kung naa ug naay `role`, mo-diretso sa `/profile`.
3. Kung kulang (token ra o walay user), i-clear ang session ug ipakita ang login.
4. Inig-login, mo-POST sa `mobile_login.php`. Kung sakto, i-save ang `token` ug `user`, dayon:
   - `operator` → `tab-one`
   - `driver` → `tab-two`

---

## Tabs (`src/app/(tabs)/_layout.tsx`)

Mo-check ang role. Kung walay role, ibalik sa login.

| Role | Makita nga tabs |
|---|---|
| Operator | Dashboard, Remittances, Drivers, Units, Profile |
| Driver | Dashboard, Remittances, Profile |

---

## Mga Screen

| File | Gamit |
|---|---|
| `profile.tsx` | Mokuha sa user (`me.php`) ug assigned unit (`units.php`). Naay Logout (`logout.php`). |
| `tab-one.tsx` | Operator dashboard: total drivers, units, remittances, ug total shortage. |
| `tab-two.tsx` | Driver dashboard: total paid, outstanding shortage, ug weekly history. |
| `drivers.tsx` | List, search, add, edit, delete sa mga driver. |
| `units.tsx` | List, search, add, edit, delete sa mga unit. |
| `remittances.tsx` | List, search, add, edit, delete sa mga remittance. |

---

## API (`boundarylog-mobile-api/api`)

| File | Gamit |
|---|---|
| `_mobile_auth.php` | Mo-read sa `Bearer` token, i-hash (sha256), i-check sa `user_tokens` table. Kung wala o expired, `401`. Ang `require_mobile_role()` mag-block kung dili tugma ang role. |
| `mobile_login.php` | I-check ang username ug password (`password_verify`), dayon mo-create og 30-day token. |
| `me.php` | Ibalik ang naka-login nga user. |
| `drivers.php`, `units.php`, `remittances.php` | CRUD. Operator ra ang makadugang/edit/delete. Driver makakita ra sa iyang kaugalingong records. |
| `_mobile_rules.php` | Calculation sa boundary (tan-awa sa ubos). |
| `db.php` | Mo-connect sa MySQL. Kung naay `DATABASE_URL` (hosted), gamiton kini; kung wala, mogamit sa local XAMPP database. |
| `logout.php` | Mag-delete sa token sa database. |

### Calculation sa Boundary (`_mobile_rules.php`)

- Ang semana gikan **Lunes hangtod Dominggo**.
- `expected` = bilang sa adlaw × `daily_boundary`
- `shortage` = nakaraan nga shortage + `expected` − bayad
- Ang shortage mo-carry sa sunod nga semana.

---

## Tinubdan sa Datos (Database Tables)

| Table | Sulod |
|---|---|
| `users` | Account ug role |
| `drivers` | Driver info ug naka-assign nga unit |
| `units` | Tricycle unit ug `daily_boundary` |
| `remittances` | Bayad sa driver |
| `user_tokens` | Mga login token |
