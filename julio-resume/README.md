# Julio Domingo Salvador — Resume Site

Responsive, single-page resume. Plain HTML/CSS, no build step.

## Add your photo

Drop your headshot at `assets/photo.jpg`, then in `index.html` replace:

```html
<div class="photo-placeholder" id="photoSlot">PHOTO</div>
```

with:

```html
<img class="photo" src="assets/photo.jpg" alt="Julio Domingo Salvador">
```

## Local preview

```bash
npm start
# then open http://localhost:8000
```

## Deploy to Vercel

From inside this folder:

```bash
npx vercel --prod
```

Or in the Vercel dashboard: **New Project → Import this repo → set Root Directory to `julio-resume`**.
