# Mipango Food Company 🍲

Authentic East African cuisine delivered fresh to your door. This is a modern, responsive website for Mipango Food Company with integrated shopping cart, multiple payment options, and SEO optimization.

## 🌟 Features

### 1. **Shopping Cart System**
- Add/remove items from cart
- Persistent cart (localStorage)
- Real-time cart count in navigation
- Modal checkout interface

### 2. **Payment Integration**
- **M-Pesa**: Integrated for Kenyan customers
- **Stripe**: Credit/Debit card payments
- **Cash on Delivery**: Direct payment option
- Form validation for all payment methods

### 3. **SEO Optimization**
- Meta tags (description, keywords, author)
- Open Graph tags for social sharing
- Semantic HTML structure
- Mobile-friendly responsive design
- Fast loading with optimized assets
- Structured data ready (can add JSON-LD)

### 4. **Analytics & Tracking**
- Google Analytics integration ready (add tracking ID)
- Event tracking for conversions
- Cart abandonment tracking potential

### 5. **User Experience**
- Smooth scroll animations
- Intersection observer for lazy loading reveals
- Form validation with helpful error messages
- Responsive design (mobile, tablet, desktop)
- Accessibility features (alt text, semantic HTML, ARIA labels)

## 📁 Project Structure

```
mipango-food/
├── index.html          # Main HTML file with semantic structure
├── styles.css          # All styles with CSS custom properties
├── script.js           # JavaScript functionality (cart, forms, analytics)
├── README.md           # This file
├── .gitignore          # Git ignore file
└── vercel.json         # Vercel deployment config (optional)
```

## 🚀 Quick Start

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/blessingstyu23-eng/mipango-food.git
cd mipango-food
```

2. Open with a local server:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if you have http-server installed)
npx http-server
```

3. Visit `http://localhost:8000`

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

**Environment Variables** (if using Stripe):
```
VITE_STRIPE_PUBLIC_KEY=your_stripe_key
```

### Deploy to GitHub Pages

1. Push to `main` branch
2. Go to Settings → Pages
3. Set source to `main` branch
4. Site will be published at `https://blessingstyu23-eng.github.io/mipango-food/`

### Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the project folder
3. Or connect GitHub for auto-deployment

## 🛒 Shopping Cart Features

### How It Works

1. Click "Add to Cart" on any menu item
2. Click cart icon or "View Cart & Checkout" button
3. Review items in modal
4. Fill checkout form with delivery details
5. Select payment method
6. Complete order

### Local Storage

Cart data is saved in browser's localStorage, so items persist across sessions.

## 💳 Payment Methods

### M-Pesa Integration
- Requires M-Pesa API key
- Update phone number validation if needed
- Currently shows demo confirmation

### Stripe Integration
- Requires Stripe public/secret keys
- Add `stripe.js` library for production
- Handle payment processing in backend

### Cash on Delivery
- Shows order confirmation
- Delivery agent collects payment

## ✅ Form Validation

```javascript
// Email validation
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Phone validation (10+ digits)
const validatePhone = (phone) => /^[0-9]{10,}$/.test(phone.replace(/\D/g, ''));
```

## 🎯 SEO Best Practices Implemented

✅ **Meta Tags**
- Descriptive page title
- Meta description (160 chars)
- Relevant keywords
- Author tag

✅ **Open Graph Tags**
- og:title, og:description
- og:image (1200x630px)
- og:url

✅ **Technical SEO**
- Mobile-friendly viewport
- Fast load time
- CSS/JS minification ready
- Semantic HTML (h1, nav, section, footer)
- Image optimization (emoji icons, no heavy images)

✅ **Content SEO**
- Keyword-rich headings
- Proper heading hierarchy
- Meta descriptions
- Internal linking

## 📊 Analytics Setup

### Google Analytics

1. Add your Google Analytics ID in `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

2. Track custom events:
```javascript
gtag('event', 'add_to_cart', {
  'value': price,
  'currency': 'KES',
  'items': [item_name]
});
```

## 🎨 Customization

### Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
  --cream: #FAF6EE;
  --warm-white: #FFF9F2;
  --deep-brown: #2C1810;
  --rich-orange: #D4541A;
  --golden: #E8A020;
  --warm-tan: #C4956A;
  --leaf-green: #3A6B35;
  --light-tan: #F0E4D0;
}
```

### Menu Items
Edit product cards in `index.html` (`.product-card` sections)

### Contact Info
Update footer contact details with actual business info

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Notes

- Payment keys should be in environment variables
- Validate all inputs on both client and server
- Use HTTPS for production
- Never expose sensitive keys in code
- Implement CORS properly

## 🐛 Troubleshooting

### Cart not persisting?
- Check if localStorage is enabled
- Clear browser cache
- Try incognito/private mode

### Payment not working?
- Check browser console for errors
- Verify API keys are correct
- Ensure backend endpoints are configured
- Check CORS settings

### Styles not loading?
- Verify `styles.css` is in root directory
- Check file paths in `index.html`
- Clear browser cache
- Reload page

## 📈 Performance Optimization

- ✅ CSS is inline for above-fold content
- ✅ JavaScript is deferred
- ✅ No heavy external libraries
- ✅ Emoji icons instead of images
- ✅ CSS custom properties for theming
- ✅ Mobile-first responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source. Feel free to use it for your business.

## 📞 Support

For questions or issues:
- Email: hello@mipango.co.ke
- Phone: +254 700 000 000
- Hours: Mon–Sun: 7am–10pm

---

**Built with ❤️ for Authentic East African Cuisine**