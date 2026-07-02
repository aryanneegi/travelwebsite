import { NextResponse } from 'next/server';

const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Trail to Peaks - Website Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; color: #1a1a1a; line-height: 1.6; }
        .page { page-break-after: always; padding: 40px; min-height: 100vh; }
        h1 { font-size: 36px; color: #c85a1f; margin-bottom: 20px; border-bottom: 3px solid #2d5016; }
        h2 { font-size: 24px; color: #2d5016; margin: 20px 0 15px; }
        h3 { font-size: 18px; color: #a34818; margin: 15px 0 10px; }
        p { margin-bottom: 12px; }
        ul { margin-left: 30px; margin-bottom: 15px; }
        li { margin-bottom: 8px; }
        .title-page { text-align: center; padding: 100px 40px; background: linear-gradient(135deg, #c85a1f 0%, #2d5016 100%); color: white; }
        .stat { display: inline-block; background: #c85a1f; color: white; padding: 10px 20px; margin: 5px; border-radius: 6px; }
        .feature-box { background: #f5f3ee; padding: 15px; margin: 15px 0; border-left: 4px solid #c85a1f; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e8dcc8; }
        th { background: #2d5016; color: white; }
    </style>
</head>
<body>
<div class="page title-page">
    <h1>TRAIL TO PEAKS</h1>
    <p>Budget Backpacking Adventures in India</p>
    <p style="margin-top: 50px;">WEBSITE DESIGN & DEVELOPMENT REPORT</p>
    <p style="margin-top: 30px; font-size: 14px;">Live Website: https://travelwebsitedemo.vercel.app/</p>
</div>

<div class="page">
    <h1>Executive Summary</h1>
    <h2>Project Overview</h2>
    <p><strong>Trail to Peaks</strong> is a modern, fully-responsive website for a budget backpacking startup specializing in authentic travel experiences across India.</p>
    
    <h2>Key Statistics</h2>
    <div style="margin: 20px 0;">
        <span class="stat">500+ Travelers</span>
        <span class="stat">4.9★ Rating</span>
        <span class="stat">98% Recommend</span>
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
</div>

<div class="page">
    <h1>Website Architecture & Sections</h1>
    <h2>Complete Section Breakdown</h2>
    <ul>
        <li><strong>Header & Navigation:</strong> Sticky responsive navigation with mobile menu and smooth scroll links</li>
        <li><strong>Hero Section:</strong> Full-screen hero with mountain imagery, compelling headline, and dual CTAs</li>
        <li><strong>About Us:</strong> Brand story with 4 core values (Authentic, Affordable, Safe, Community)</li>
        <li><strong>Services:</strong> 4 primary offerings with descriptions, duration, pricing, and features</li>
        <li><strong>Gallery:</strong> Interactive carousel showcasing 4 featured trips</li>
        <li><strong>Testimonials:</strong> 6 authentic customer reviews with ratings and trip details</li>
        <li><strong>Blog Section:</strong> 3 featured travel guides with categories and authors</li>
        <li><strong>FAQ:</strong> 8 comprehensive Q&As with accordion expand/collapse</li>
        <li><strong>Contact Section:</strong> Full contact form, information, and newsletter signup</li>
        <li><strong>Footer:</strong> Navigation links, social media, legal pages, and copyright</li>
    </ul>
</div>

<div class="page">
    <h1>Technical Features & Implementation</h1>
    <h2>Technology Stack</h2>
    <table>
        <tr>
            <th>Technology</th>
            <th>Purpose</th>
        </tr>
        <tr>
            <td>Next.js 16</td>
            <td>React framework with App Router and optimized performance</td>
        </tr>
        <tr>
            <td>React 19.2</td>
            <td>Component library with modern features</td>
        </tr>
        <tr>
            <td>Tailwind CSS 4</td>
            <td>Responsive design framework</td>
        </tr>
        <tr>
            <td>Swiper</td>
            <td>Touch-friendly carousel component</td>
        </tr>
        <tr>
            <td>Lucide React</td>
            <td>SVG icons throughout interface</td>
        </tr>
    </table>
    
    <h2>Interactive Components</h2>
    <ul>
        <li><strong>Dynamic Gallery Carousel:</strong> Arrow navigation, thumbnail selection, smooth transitions</li>
        <li><strong>Accordion FAQ System:</strong> Smooth expand/collapse with visual feedback</li>
        <li><strong>Contact Form:</strong> Validation, success messages, email handling</li>
    </ul>
</div>

<div class="page">
    <h1>Website Screenshots & Deployment</h1>
    <h2>Live Website Access</h2>
    <p style="font-size: 16px; font-weight: 600; color: #c85a1f; margin: 20px 0;">
        https://travelwebsitedemo.vercel.app/
    </p>
    <p>Visit the live website to experience the full interactive design, animations, carousel functionality, and responsive layout across different devices.</p>
    
    <h2>Key Page Sections</h2>
    <ul>
        <li><strong>Hero Section:</strong> Full-screen background with headline, CTAs, and company statistics</li>
        <li><strong>About Us Section:</strong> Brand story and core values presentation</li>
        <li><strong>Services Section:</strong> 4 offerings with pricing and features</li>
        <li><strong>Gallery & Testimonials:</strong> Interactive carousel and customer reviews</li>
        <li><strong>Blog & FAQ Sections:</strong> Travel guides and comprehensive Q&A</li>
        <li><strong>Contact & Footer:</strong> Contact form, information, and footer links</li>
    </ul>
    
    <h2>Deployment Details</h2>
    <div class="feature-box">
        Platform: Vercel (Next.js Hosting)<br>
        Domain: https://travelwebsitedemo.vercel.app/<br>
        SSL/HTTPS: ✓ Secure connection<br>
        CDN: ✓ Global edge network<br>
        Performance: ✓ Optimized load times
    </div>
    
    <p style="margin-top: 40px; text-align: center; color: #666;">
        Trail to Peaks - Budget Backpacking in India | Report Generated: December 16, 2024
    </p>
</div>
</body>
</html>
`;

export async function GET() {
  try {
    return new NextResponse(htmlContent, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': 'attachment; filename="Trail-to-Peaks-Report.html"',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
