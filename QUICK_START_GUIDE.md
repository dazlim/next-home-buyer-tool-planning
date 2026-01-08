# Quick Start Guide: Building Phase 1 Tools

**Goal**: Get from plan to production in 12 weeks
**Tools**: Quick Path Finder + Decision Wizard
**Platform**: WordPress (realestate.com.au/home-loans/next-home-buyer/)

---

## 🚀 Getting Started (Day 1-3)

### 1. Confirm Requirements
Before writing any code, confirm:

- [ ] **WordPress Access**: Staging environment credentials
- [ ] **CRM Details**: Which system? API docs? Test credentials?
- [ ] **Design Assets**: Logo, icons (SVG format), photography
- [ ] **Analytics Setup**: Google Tag Manager container ID
- [ ] **Team Assembled**: Who's doing what?

### 2. Set Up Development Environment

```bash
# Clone the repo
git clone https://github.com/dazlim/next-home-buyer-tool-planning.git
cd next-home-buyer-tool-planning

# Create development branch
git checkout -b develop

# Set up local WordPress (choose one)
# Option A: Local by Flywheel
# Option B: MAMP/XAMPP
# Option C: Docker (wp-env)

# Navigate to WordPress plugins directory
cd /path/to/wordpress/wp-content/plugins/
```

### 3. Create Plugin Boilerplate

**Quick Path Finder:**
```bash
mkdir mc-quick-path-finder
cd mc-quick-path-finder

# Create main plugin file
touch mc-quick-path-finder.php

# Create directory structure
mkdir -p includes admin public/{css,js,partials} data assets/{images,fonts}
```

**Add this to `mc-quick-path-finder.php`:**
```php
<?php
/**
 * Plugin Name: Mortgage Choice - Quick Path Finder
 * Plugin URI: https://www.realestate.com.au/home-loans/
 * Description: 30-second tool to find best moving home path
 * Version: 1.0.0
 * Author: Mortgage Choice
 * License: Proprietary
 */

// If this file is called directly, abort.
if (!defined('WPINC')) {
    die;
}

// Plugin version
define('MC_QPF_VERSION', '1.0.0');

// Activation hook
register_activation_hook(__FILE__, 'mc_qpf_activate');
function mc_qpf_activate() {
    // Create database tables
    global $wpdb;
    $table_name = $wpdb->prefix . 'mc_tool_leads';

    $sql = "CREATE TABLE IF NOT EXISTS $table_name (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(100),
        email VARCHAR(255),
        tool_used VARCHAR(50),
        recommendation VARCHAR(100),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )";

    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
}

// Load shortcode
require_once plugin_dir_path(__FILE__) . 'includes/class-shortcode.php';
new MC_Quick_Path_Finder_Shortcode();
```

---

## 📋 Week-by-Week Milestones

### Week 1-2: Quick Path Finder Foundation
**Goal**: Basic plugin working with shortcode

**Tasks**:
1. Create plugin structure ✓
2. Build shortcode handler
3. Create question UI (HTML/CSS)
4. Make it responsive
5. Test on staging

**Deliverable**: `[mc_quick_path_finder]` shortcode displays questions

### Week 3-4: Quick Path Finder Complete
**Goal**: Fully functional with recommendations

**Tasks**:
1. Implement decision matrix logic
2. Build recommendation display
3. Add lead capture form
4. Connect to CRM API
5. Add analytics tracking

**Deliverable**: Working tool that generates leads

### Week 5-7: Decision Wizard
**Goal**: Wizard functional with progressive engagement

**Tasks**:
1. Build wizard plugin structure
2. Implement question tree traversal
3. Add financial calculations
4. Build comprehensive results screen
5. Connect Quick Path → Wizard flow

**Deliverable**: Both tools working together

### Week 8-9: Testing & Refinement
**Goal**: Production-ready quality

**Tasks**:
1. Cross-browser testing
2. Mobile testing (multiple devices)
3. Accessibility audit
4. Performance optimization
5. Security review

**Deliverable**: Launch-ready code

### Week 10-12: Launch & Iterate
**Goal**: Live in production, collecting data

**Tasks**:
1. Soft launch (limited traffic)
2. Monitor & fix bugs
3. Full launch (100% traffic)
4. Collect feedback
5. First optimization iteration

**Deliverable**: Live tools generating leads

---

## 🎨 Design System Quick Reference

### Colors (Copy-Paste Ready)
```css
/* Teal accents */
--teal-dark: #006875;
--teal-light: #A7F0F4;
--teal-gradient: linear-gradient(135deg, #006875 0%, #A7F0F4 100%);

/* CTAs */
--coral-red: #E4002B;
--navy-blue: #1A2940;

/* Neutrals */
--white: #FFFFFF;
--grey-light: #F8F9FA;
--grey-border: #E9ECEF;
--grey-text: #6C757D;
--black: #212529;
```

### Typography
```css
/* Headings */
h1 { font: 700 48px/1.2 'Helvetica Neue', Arial, sans-serif; }
h2 { font: 600 36px/1.3 'Helvetica Neue', Arial, sans-serif; }
h3 { font: 600 24px/1.4 'Helvetica Neue', Arial, sans-serif; }

/* Body */
body { font: 400 16px/1.6 'Helvetica Neue', Arial, sans-serif; }

/* Mobile */
@media (max-width: 768px) {
    h1 { font-size: 36px; }
    h2 { font-size: 28px; }
}
```

### Button Styles
```css
.mc-cta-primary {
    padding: 18px 48px;
    background: linear-gradient(135deg, #E4002B 0%, #C70026 100%);
    color: white;
    border-radius: 8px;
    font: 600 18px/1.2 'Helvetica Neue', Arial, sans-serif;
    box-shadow: 0 4px 12px rgba(228, 0, 43, 0.24);
    transition: all 0.3s ease;
}

.mc-cta-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(228, 0, 43, 0.32);
}
```

---

## 🔧 Common Code Patterns

### 1. Enqueue Assets (WordPress)
```php
function mc_qpf_enqueue_assets() {
    // Only load if shortcode present
    global $post;
    if (!has_shortcode($post->post_content, 'mc_quick_path_finder')) {
        return;
    }

    wp_enqueue_style(
        'mc-path-finder',
        plugin_dir_url(__FILE__) . 'public/css/path-finder.min.css',
        array(),
        MC_QPF_VERSION
    );

    wp_enqueue_script(
        'mc-path-finder',
        plugin_dir_url(__FILE__) . 'public/js/path-finder.min.js',
        array('jquery'),
        MC_QPF_VERSION,
        true
    );

    // Pass data to JavaScript
    wp_localize_script('mc-path-finder', 'mcData', array(
        'ajaxUrl' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('mc_nonce')
    ));
}
add_action('wp_enqueue_scripts', 'mc_qpf_enqueue_assets');
```

### 2. AJAX Handler (WordPress)
```php
function mc_qpf_submit_lead() {
    // Verify nonce
    check_ajax_referer('mc_nonce', 'nonce');

    // Sanitize inputs
    $email = sanitize_email($_POST['email']);
    $name = sanitize_text_field($_POST['name']);

    // Validate
    if (!is_email($email)) {
        wp_send_json_error('Invalid email');
        return;
    }

    // Store in database
    global $wpdb;
    $wpdb->insert($wpdb->prefix . 'mc_tool_leads', array(
        'email' => $email,
        'first_name' => $name,
        'tool_used' => 'quick_path_finder'
    ));

    // Send to CRM (async)
    // ... CRM code here ...

    wp_send_json_success('Thank you!');
}
add_action('wp_ajax_mc_submit_lead', 'mc_qpf_submit_lead');
add_action('wp_ajax_nopriv_mc_submit_lead', 'mc_qpf_submit_lead');
```

### 3. Analytics Tracking (JavaScript)
```javascript
function trackEvent(eventName, data) {
    // GTM dataLayer
    if (window.dataLayer) {
        window.dataLayer.push({
            'event': 'mc_tool_event',
            'eventName': eventName,
            'eventData': data
        });
    }

    // Also send to WordPress for admin dashboard
    jQuery.ajax({
        url: mcData.ajaxUrl,
        method: 'POST',
        data: {
            action: 'mc_track_event',
            nonce: mcData.nonce,
            event: eventName,
            data: JSON.stringify(data)
        }
    });
}

// Usage
trackEvent('question_answered', {
    question: 'q1',
    answer: 'yes'
});
```

---

## 📊 Testing Checklist

### Before Staging Deploy
- [ ] Code passes linting (ESLint, PHPCS)
- [ ] No console errors in browser
- [ ] All CTAs functional
- [ ] Form validation works
- [ ] Mobile responsive (test on real device)
- [ ] Works without JavaScript (graceful degradation)

### Before Production Deploy
- [ ] All QA tests passed
- [ ] Cross-browser tested (Chrome, Firefox, Safari, Edge)
- [ ] Mobile tested (iOS, Android)
- [ ] Lighthouse score >90
- [ ] No accessibility errors (run Axe)
- [ ] CRM integration tested end-to-end
- [ ] Analytics events firing correctly
- [ ] Backup and rollback plan ready

---

## 🐛 Common Issues & Solutions

### Issue: Shortcode doesn't display
**Solution**:
1. Check plugin is activated
2. Verify shortcode spelling: `[mc_quick_path_finder]`
3. Check PHP error logs for issues

### Issue: CSS/JS not loading
**Solution**:
1. Check if assets enqueued correctly
2. Verify file paths are correct
3. Clear WordPress cache
4. Check browser console for 404 errors

### Issue: AJAX calls failing
**Solution**:
1. Verify nonce is being passed correctly
2. Check WordPress admin-ajax.php is accessible
3. Look for PHP errors in server logs
4. Verify action hooks are registered

### Issue: Mobile layout broken
**Solution**:
1. Test on real devices, not just browser resize
2. Check CSS media queries
3. Verify touch targets are 44x44px minimum
4. Test landscape and portrait orientations

---

## 📞 Getting Help

**Have questions?**
1. Check implementation plan: `/IMPLEMENTATION_PLAN.md`
2. Review technical specs: `/technical-specs/`
3. Look at concept documents: `/concepts/`
4. Review existing site analysis: `/research/existing-site-analysis.md`

**Need code examples?**
- Decision matrix: See Concept 04
- Question tree: See Concept 02
- WordPress patterns: See technical specs

---

## ✅ Definition of Done

**A feature is "done" when**:
- [ ] Code written and passes linting
- [ ] Unit tests written and passing
- [ ] Manually tested (happy path + edge cases)
- [ ] Responsive on mobile/tablet/desktop
- [ ] Accessible (keyboard nav, screen reader)
- [ ] Analytics tracking implemented
- [ ] Code reviewed by peer
- [ ] Deployed to staging
- [ ] Stakeholder approved
- [ ] Documentation updated

---

## 🎯 Success Metrics Cheat Sheet

**Monitor these weekly:**
- Completion rate: Should be >55% (Quick Path), >45% (Wizard)
- Drop-off points: Which question loses most users?
- CTA click rate: Should be >30%
- Lead submissions: Targeting 50+ per week
- Broker feedback: Lead quality score >3.5/5

**Red flags:**
- ⚠️ Completion rate <40%
- ⚠️ JavaScript errors
- ⚠️ Page load time >3s
- ⚠️ Mobile completion <<desktop
- ⚠️ No CRM submissions (integration broken)

---

**Remember**: Ship often, measure everything, iterate quickly!

Good luck! 🚀
