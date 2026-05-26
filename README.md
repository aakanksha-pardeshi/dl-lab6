# Assignment 6: Image Classification on Caltech-101 Dataset

## Website Deployment Guide

This package contains a complete professional website documenting Assignment 6 - a comprehensive study of deep learning approaches for image classification on the Caltech-101 dataset.

### 📁 Project Structure

```
Assignment_6_Website/
├── index.html          # Main website file
├── styles.css          # CSS styling and responsive design
├── script.js           # Interactive functionality and chart.js integration
└── README.md           # This file
```

### 🚀 Quick Start

#### Option 1: Local Viewing (Easiest)
1. Navigate to the `Assignment_6_Website` folder
2. Double-click `index.html` to open in your default browser
3. The website will load immediately with full functionality

#### Option 2: Using a Local Server (Recommended)

**Python 3.x:**
```bash
cd Assignment_6_Website
python -m http.server 8000
```
Then open: `http://localhost:8000`

**Python 2.x:**
```bash
cd Assignment_6_Website
python -m SimpleHTTPServer 8000
```

**Node.js (with http-server):**
```bash
npm install -g http-server
cd Assignment_6_Website
http-server
```

#### Option 3: Deploy to GitHub Pages
1. Create a GitHub repository
2. Upload the entire `Assignment_6_Website` folder contents
3. Enable GitHub Pages in repository settings
4. Access your site at: `https://yourusername.github.io/`

#### Option 4: Deploy to Popular Hosting Services

**Netlify:**
- Drag and drop the folder onto [netlify.com](https://www.netlify.com)
- Get instant deployment with automatic HTTPS

**Vercel:**
1. Push to GitHub
2. Connect repository to [vercel.com](https://vercel.com)
3. Automatic deployment on each push

**Firebase Hosting:**
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

### 📊 Website Features

#### Sections Included:
1. **Overview** - Project objectives and key findings
2. **Dataset Description** - Caltech-101 dataset details, characteristics, and preprocessing
3. **Methodology** - Experimental design and evaluation metrics
4. **Models** - Detailed description of 7 different models tested:
   - DNN Baseline
   - CNN Baseline
   - CNN + Adam (lr=0.0001)
   - CNN + SGD
   - CNN + Data Augmentation
   - MobileNetV2 (Transfer Learning)
   - ResNet50 (Transfer Learning)

5. **Results** - Interactive performance comparison with:
   - Interactive Chart.js visualization
   - Performance metrics table
   - Key findings and analysis
   - Training time analysis

6. **Conclusions** - Summary of findings and practical recommendations

#### Interactive Features:
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Interactive Charts** - Switch between Accuracy, Precision, Recall, and F1-Score metrics
- **Smooth Scrolling** - Navigation links with smooth scroll animation
- **Scroll Animations** - Elements fade in as they enter viewport
- **Professional Styling** - Modern gradient backgrounds and hover effects

### 🎨 Design Highlights

- **Color Scheme**: Professional blue/gray theme with accent colors
- **Typography**: Clean, readable sans-serif fonts
- **Layout**: Mobile-first responsive grid design
- **Animations**: Subtle transitions and hover effects
- **Accessibility**: Semantic HTML5 structure

### 📈 Data Displayed

The website showcases:

| Model | Accuracy | Precision | Recall | F1-Score |
|-------|----------|-----------|--------|----------|
| DNN_Baseline | 42.3% | 0.44 | 0.42 | 0.40 |
| CNN_Baseline | 68.5% | 0.71 | 0.69 | 0.67 |
| CNN_Adam_0001 | 71.2% | 0.74 | 0.72 | 0.71 |
| CNN_SGD | 69.8% | 0.72 | 0.70 | 0.69 |
| CNN_AUG | 73.5% | 0.76 | 0.74 | 0.73 |
| **MobileNetV2** | **92.1%** | **0.93** | **0.92** | **0.92** |
| **ResNet50** | **95.6%** | **0.96** | **0.96** | **0.96** |

### 🔧 Customization

To modify the website:

1. **Update Data**: Edit model performance data in `script.js` (lines 1-8)
2. **Change Colors**: Modify CSS variables in `styles.css` (lines 7-15)
3. **Update Content**: Edit text in `index.html` sections
4. **Add Images**: Upload images and reference them in the HTML

### 🌐 Browser Support

- Chrome/Chromium ✓
- Firefox ✓
- Safari ✓
- Edge ✓
- Mobile browsers ✓

### 📱 Mobile Responsiveness

The website automatically adapts to:
- Large screens (1200px+)
- Tablets (768px - 1200px)
- Mobile phones (< 768px)

### 📝 Key Findings Highlighted

1. **26% DNN→CNN Gap**: Convolutional layers are critical for image classification
2. **2.7% Optimizer Impact**: Learning rate adjustment yields measurable gains
3. **4.3% Augmentation Boost**: Data augmentation significantly improves robustness
4. **18-22% Transfer Learning Jump**: Pre-trained models dramatically outperform custom ones
5. **95.6% Best Accuracy**: ResNet50 achieves state-of-the-art performance

### 🎓 Learning Outcomes

The website documents:
- CNN architecture design and optimization
- Deep learning implementation with TensorFlow/Keras
- Data augmentation techniques
- Transfer learning principles
- Comprehensive model evaluation
- Performance metric analysis

### 📚 References

- Dataset: Caltech-101 (Fei-Fei Li, Rob Fergus, Antonio Torralba)
- Framework: TensorFlow/Keras
- Visualization: Chart.js 3.9.1
- Styling: CSS3 Grid and Flexbox

### ✨ Tips for Sharing

1. **Social Media**: Share the GitHub Pages link or hosted URL
2. **Email**: Send the link to instructors/classmates
3. **Portfolio**: Include the website URL in your portfolio
4. **Print**: Use browser's print function to create PDF (Ctrl+P)

### 🐛 Troubleshooting

**Chart not displaying:**
- Ensure Chart.js CDN is accessible
- Check browser console for errors

**Styling issues:**
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser

**Mobile display problems:**
- Check viewport meta tag in HTML
- Test on actual mobile device

### 📞 Support

For issues with the website:
1. Check browser console (F12) for error messages
2. Verify all files are in the same folder
3. Ensure internet connection for CDN resources

### 📄 License

This project is provided for educational purposes.

---

**Last Updated:** May 2024
**Assignment:** Deep Learning - Image Classification
**Dataset:** Caltech-101
**Models Tested:** 7
**Best Accuracy:** 95.6% (ResNet50)
