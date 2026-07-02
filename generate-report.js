const fs = require('fs');
const path = require('path');
const pdf = require('html-pdf');

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Trail to Peaks - Website Report</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #1a1a1a;
            background: #faf8f3;
            line-height: 1.6;
        }
        
        .page {
            page-break-after: always;
            width: 100%;
            padding: 40px;
            background: white;
            min-height: 100vh;
        }
        
        .page:last-child {
            page-break-after: avoid;
        }
        
        .header-link {
            background: #c85a1f;
            color: white;
            padding: 15px 20px;
            margin-bottom: 30px;
            border-radius: 8px;
            display: inline-block;
            text-decoration: none;
            font-weight: 600;
            font-size: 16px;
        }
        
        .title-page {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            min-height: 100vh;
            background: linear-gradient(135deg, #c85a1f 0%, #2d5016 100%);
            color: white;
        }
        
        .title-page h1 {
            font-size: 48px;
            margin-bottom: 20px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }
        
        .title-page p {
            font-size: 20px;
            margin-bottom: 10px;
            opacity: 0.95;
        }
        
        .title-page .subtitle {
            font-size: 16px;
            margin-top: 30px;
            opacity: 0.9;
        }
        
        h1 {
            font-size: 36px;
            color: #c85a1f;
            margin-bottom: 20px;
            border-bottom: 3px solid #2d5016;
            padding-bottom: 15px;
        }
        
        h2 {
            font-size: 24px;
            color: #2d5016;
            margin-top: 25px;
            margin-bottom: 15px;
        }
        
        h3 {
            font-size: 18px;
            color: #a34818;
            margin-top: 15px;
            margin-bottom: 10px;
        }
        
        p {
            margin-bottom: 12px;
            line-height: 1.8;
        }
        
        ul, ol {
            margin-left: 30px;
            margin-bottom: 15px;
        }
        
        li {
            margin-bottom: 8px;
        }
        
        .feature-box {
            background: #f5f3ee;
            padding: 15px;
            margin: 15px 0;
            border-left: 4px solid #c85a1f;
            border-radius: 4px;
        }
        
        .highlight {
            background: #fffbf0;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border: 1px solid #e8dcc8;
        }
        
        .stat {
            display: inline-block;
            background: #c85a1f;
            color: white;
            padding: 10px 20px;
            margin: 5px;
            border-radius: 6px;
            font-weight: 600;
        }
        
        .screenshot-section {
            margin: 30px 0;
            page-break-inside: avoid;
        }
        
        .screenshot-section img {
            width: 100%;
            height: auto;
            border: 1px solid #e8dcc8;
            border-radius: 8px;
            margin: 15px 0;
        }
        
        .screenshot-section h3 {
            margin-top: 0;
        }
        
        .section-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 20px 0;
        }
        
        .grid-item {
            padding: 15px;
            background: #f5f3ee;
            border-radius: 8px;
            border-left: 4px solid #2d5016;
        }
        
        .grid-item h4 {
            color: #2d5016;
            margin-bottom: 8px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #e8dcc8;
        }
        
        th {
            background: #2d5016;
            color: white;
            font-weight: 600;
        }
        
        tr:nth-child(even) {
            background: #f5f3ee;
        }
        
        .footer-note {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #e8dcc8;
            font-size: 12px;
            color: #666;
            text-align: center;
        }
        
        .page-number {
            text-align: right;
            color: #999;
            font-size: 12px;
            margin-top: 30px;
        }
    </style>
</head>
<body>

<!-- PAGE 1: TITLE PAGE -->
<div class="page title-page">
    <h1>TRAIL TO PEAKS</h1>
    <p>Budget Backpacking Adventures in India</p>
    <div class="subtitle" style="margin-top: 50px;">
        <p style="font-size: 14px; margin-bottom: 5px;">WEBSITE DESIGN & DEVELOPMENT REPORT</p>
        <p style="font-size: 14px; margin-bottom: 5px;">Complete Overview & Analysis</p>
        <p style="font-size: 12px; margin-top: 30px; opacity: 0.8;">Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
    <div style="margin-top: 50px; font-size: 14px;">
        <p style="margin-bottom: 10px;">🌍 Live Website:</p>
        <p style="font-size: 13px; letter-spacing: 0.5px;">https://travelwebsitedemo.vercel.app/</p>
    </div>
</div>

<!-- PAGE 2: EXECUTIVE SUMMARY & OVERVIEW -->
<div class="page">
    <div class="header-link">
        📍 https://travelwebsitedemo.vercel.app/
    </div>
    
    <h1>Executive Summary</h1>
    
    <div class="highlight">
        <h3>Project Overview</h3>
        <p><strong>Trail to Peaks</strong> is a modern, fully-responsive website for a budget backpacking startup specializing in authentic travel experiences across India. The website is designed to inspire wanderlust while building trust with budget-conscious travelers seeking genuine adventure.</p>
    </div>
    
    <h2>Key Statistics</h2>
    <div style="margin: 20px 0;">
        <span class="stat">500+ Travelers Served</span>
        <span class="stat">4.9★ Average Rating</span>
        <span class="stat">98% Recommendation</span>
        <span class="stat">12 Destinations</span>
    </div>
    
    <h2>Website Objectives</h2>
    <ul>
        <li>Establish brand credibility and showcase authentic travel experiences</li>
        <li>Convert visitors into paying customers through compelling storytelling</li>
        <li>Build community and trust with transparent pricing and testimonials</li>
        <li>Provide comprehensive travel guidance through blog and FAQ sections</li>
        <li>Enable seamless customer contact and inquiry management</li>
    </ul>
    
    <h2>Design Philosophy</h2>
    <p>The website combines <strong>adventure-inspired aesthetics</strong> with <strong>professional credibility</strong>. Using a warm, earthy color palette (terracotta, forest green, cream), the design evokes mountain landscapes and authentic travel experiences while maintaining modern professionalism.</p>
    
    <div class="feature-box">
        <strong>Color Scheme:</strong>
        <ul style="margin-top: 10px;">
            <li>Primary: Terracotta (#c85a1f) - Warmth & Adventure</li>
            <li>Accent: Forest Green (#2d5016) - Nature & Sustainability</li>
            <li>Background: Cream (#faf8f3) - Approachability</li>
            <li>Secondary: Warm Browns (#d4a574) - Authenticity</li>
        </ul>
    </div>
    
    <div class="page-number">Page 2</div>
</div>

<!-- PAGE 3: WEBSITE STRUCTURE & SECTIONS -->
<div class="page">
    <h1>Website Architecture & Sections</h1>
    
    <h2>Complete Section Breakdown</h2>
    
    <div class="section-grid">
        <div class="grid-item">
            <h4>🔝 Header & Navigation</h4>
            <p>Sticky responsive navigation with mobile hamburger menu, smooth scroll links to all sections, and prominent CTA buttons.</p>
        </div>
        
        <div class="grid-item">
            <h4>🏔️ Hero Section</h4>
            <p>Full-screen hero with stunning mountain imagery, compelling headline, dual CTAs, and key value propositions displayed prominently.</p>
        </div>
        
        <div class="grid-item">
            <h4>📖 About Us</h4>
            <p>Brand story, mission statement, 4 core values (Authentic, Affordable, Safe, Community), and reasons to choose Trail to Peaks.</p>
        </div>
        
        <div class="grid-item">
            <h4>🎯 Services</h4>
            <p>4 primary offerings with detailed descriptions, duration, pricing, and unique features for each service type offered.</p>
        </div>
        
        <div class="grid-item">
            <h4>📸 Gallery</h4>
            <p>Interactive carousel showcasing 4 featured trips with navigation controls, thumbnail selection, and image captions.</p>
        </div>
        
        <div class="grid-item">
            <h4>⭐ Testimonials</h4>
            <p>6 authentic customer reviews with ratings, traveler names, locations, specific trip details, and impressive statistics bar.</p>
        </div>
        
        <div class="grid-item">
            <h4>📰 Blog Section</h4>
            <p>3 featured travel guides with titles, categories, author information, publication dates, and "Read More" CTAs.</p>
        </div>
        
        <div class="grid-item">
            <h4>❓ FAQ</h4>
            <p>8 comprehensive Q&As about budget travel, safety, destinations, and logistics with smooth accordion expand/collapse functionality.</p>
        </div>
    </div>
    
    <h2>Additional Features</h2>
    <ul>
        <li><strong>Contact Section:</strong> Full contact form with validation, contact information, and location details</li>
        <li><strong>Newsletter Integration:</strong> Email signup features in footer and contact section for marketing campaigns</li>
        <li><strong>Footer:</strong> Comprehensive footer with links, social media, contact info, and legal pages</li>
        <li><strong>Mobile Optimization:</strong> Fully responsive design optimized for all device sizes</li>
    </ul>
    
    <div class="page-number">Page 3</div>
</div>

<!-- PAGE 4: FEATURES & TECHNICAL HIGHLIGHTS -->
<div class="page">
    <h1>Technical Features & Implementation</h1>
    
    <h2>Interactive Components</h2>
    <div class="feature-box">
        <strong>✨ Dynamic Gallery Carousel</strong>
        <p style="margin-top: 8px;">Image carousel with arrow navigation, thumbnail selection, smooth transitions, and responsive image scaling across all devices.</p>
    </div>
    
    <div class="feature-box">
        <strong>🎯 Accordion FAQ System</strong>
        <p style="margin-top: 8px;">Smooth expand/collapse animations with visual feedback, organized Q&A structure, and accessible keyboard navigation.</p>
    </div>
    
    <div class="feature-box">
        <strong>📝 Contact Form</strong>
        <p style="margin-top: 8px;">Functional form with client-side validation, success/error messages, email field validation, and message submission handling.</p>
    </div>
    
    <h2>Technology Stack</h2>
    <table>
        <tr>
            <th>Technology</th>
            <th>Purpose</th>
        </tr>
        <tr>
            <td><strong>Next.js 16</strong></td>
            <td>React framework with App Router, server-side rendering, and optimized performance</td>
        </tr>
        <tr>
            <td><strong>React 19.2</strong></td>
            <td>Component library with hooks, modern features, and optimized rendering</td>
        </tr>
        <tr>
            <td><strong>Tailwind CSS 4</strong></td>
            <td>Utility-first CSS framework for responsive, mobile-first design</td>
        </tr>
        <tr>
            <td><strong>Swiper</strong></td>
            <td>Touch-friendly carousel/slider component for image gallery</td>
        </tr>
        <tr>
            <td><strong>Lucide React</strong></td>
            <td>Beautiful, consistent SVG icons throughout the interface</td>
        </tr>
    </table>
    
    <h2>Design & UX Features</h2>
    <ul>
        <li><strong>Responsive Layout:</strong> Mobile-first approach with breakpoints for tablet and desktop</li>
        <li><strong>Smooth Interactions:</strong> Hover effects, transitions, and visual feedback on all interactive elements</li>
        <li><strong>Accessibility:</strong> Semantic HTML, ARIA labels, keyboard navigation support</li>
        <li><strong>Performance:</strong> Optimized images, lazy loading, efficient CSS, and minimal JavaScript</li>
        <li><strong>SEO Optimized:</strong> Meta tags, proper heading hierarchy, descriptive alt text for images</li>
    </ul>
    
    <h2>Mobile Experience</h2>
    <div class="highlight">
        <p>✓ Responsive hamburger navigation menu</p>
        <p>✓ Touch-optimized buttons and interactive elements</p>
        <p>✓ Stacking layouts that adapt to small screens</p>
        <p>✓ Optimized images and reduced file sizes</p>
        <p>✓ Fast loading times and smooth interactions</p>
    </div>
    
    <div class="page-number">Page 4</div>
</div>

<!-- PAGE 5: SCREENSHOTS & DEPLOYMENT -->
<div class="page">
    <h1>Website Screenshots & Details</h1>
    
    <div class="highlight">
        <h3>🌐 Live Website Access</h3>
        <p style="font-size: 16px; font-weight: 600; color: #c85a1f; margin: 10px 0;">
            https://travelwebsitedemo.vercel.app/
        </p>
        <p style="margin-top: 15px;">Visit the live website to experience the full interactive design, animations, carousel functionality, and responsive layout across different devices.</p>
    </div>
    
    <h2>Key Page Sections</h2>
    
    <div class="screenshot-section">
        <h3>1. Hero Section</h3>
        <p>The hero section features a stunning full-screen background with the main headline "Explore India on Your Budget," subheading about authentic experiences, and dual call-to-action buttons (Browse Trips & Learn More). Displays key statistics about the company.</p>
    </div>
    
    <div class="screenshot-section">
        <h3>2. About Us Section</h3>
        <p>Presents the brand story with a compelling narrative about authentic travel, followed by four core values: Authentic Experiences, Affordable Pricing, Safety First, and Community Focused. Each value includes descriptive text.</p>
    </div>
    
    <div class="screenshot-section">
        <h3>3. Services Section</h3>
        <p>Showcases 4 primary service offerings: Multi-Day Mountain Treks (starting ₹8,999), 5-Day Budget Packages (₹14,999), Group Adventure Experiences (₹12,999), and Custom Itineraries (Contact for pricing). Each includes duration, group size, and unique features.</p>
    </div>
    
    <div class="screenshot-section">
        <h3>4. Gallery & Testimonials</h3>
        <p>Interactive carousel displaying featured trips from different regions of India with smooth navigation controls. Followed by customer testimonials featuring 6 authentic reviews with ratings, traveler information, and specific trip feedback.</p>
    </div>
    
    <div class="screenshot-section">
        <h3>5. Blog & FAQ Sections</h3>
        <p>Blog section featuring 3 travel guides with titles like "Budget Tips for India Travel," "Safety Guide for Solo Travelers," and "Best Monsoon Destinations." FAQ section with 8 comprehensive questions about pricing, safety, destinations, and logistics.</p>
    </div>
    
    <div class="screenshot-section">
        <h3>6. Contact & Footer</h3>
        <p>Contact section includes a functional contact form (Name, Email, Message fields), company contact information, location details, and newsletter signup. Comprehensive footer with navigation links, social media, legal pages, and copyright information.</p>
    </div>
    
    <h2>Deployment & Access</h2>
    <div class="feature-box">
        <strong>Platform:</strong> Vercel (Next.js Hosting)<br>
        <strong>Domain:</strong> https://travelwebsitedemo.vercel.app/<br>
        <strong>SSL/HTTPS:</strong> ✓ Secure connection<br>
        <strong>CDN:</strong> ✓ Global edge network<br>
        <strong>Performance:</strong> ✓ Optimized load times
    </div>
    
    <h2>Development Readiness</h2>
    <p>The website is production-ready with clean, maintainable code structure, component-based architecture, and easy customization options. Future enhancements can include payment integration, booking system, real-time availability calendar, and advanced analytics.</p>
    
    <div class="footer-note">
        <p><strong>Report Generated:</strong> ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <p style="margin-top: 5px;">Trail to Peaks - Budget Backpacking in India | https://travelwebsitedemo.vercel.app/</p>
    </div>
    
    <div class="page-number">Page 5</div>
</div>

</body>
</html>
`;

// Create HTML file
const htmlPath = '/tmp/report.html';
fs.writeFileSync(htmlPath, htmlContent);

// PDF options
const options = {
    format: 'A4',
    orientation: 'portrait',
    type: 'pdf',
    quality: 100,
    margin: 0,
};

// Generate PDF
const pdfPath = '/vercel/share/v0-project/public/Trail-to-Peaks-Website-Report.pdf';

pdf.create(htmlContent, options).toFile(pdfPath, (err, res) => {
    if (err) {
        console.error('PDF generation error:', err);
        process.exit(1);
    }
    console.log('✓ PDF report generated successfully!');
    console.log('📄 File saved at:', pdfPath);
    console.log('📊 File size:', Math.round(fs.statSync(pdfPath).size / 1024), 'KB');
});
