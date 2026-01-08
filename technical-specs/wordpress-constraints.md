# WordPress Technical Constraints & Considerations

## Platform Information

**Target Platform**: WordPress (realestate.com.au)
**Deployment Model**: Custom plugin
**Integration Method**: Shortcode embedded in existing page

---

## Technical Constraints

### 1. WordPress Version & Environment
**Need to confirm:**
- WordPress version (5.x? 6.x?)
- PHP version
- Theme framework (custom? Genesis? Divi?)
- Existing page builder (Elementor? Gutenberg? Visual Composer?)
- Server environment (managed hosting? WP Engine? VIP?)

### 2. Existing Tech Stack
**Need to document:**
- JavaScript libraries already loaded (jQuery version?)
- CSS framework (Bootstrap? Foundation? Custom?)
- Form handling (Gravity Forms? Contact Form 7? Custom?)
- Analytics (Google Analytics? GTM? Custom tracking?)
- CRM integration (Salesforce? HubSpot? Custom?)

### 3. Performance Requirements
**Constraints:**
- Page load time budget: [TBD]
- JavaScript bundle size limit: [TBD]
- Mobile performance targets: [TBD]
- Server response time: [TBD]

**Considerations:**
- CDN availability?
- Caching strategy (WP Rocket? W3 Total Cache?)
- Image optimization requirements
- Lazy loading strategy

### 4. Security & Compliance
**Requirements:**
- Data privacy regulations (GDPR? Australian Privacy Act?)
- PCI compliance (if handling payment data)
- SSL/HTTPS requirement
- OWASP top 10 considerations
- XSS/CSRF protection
- SQL injection prevention
- Input validation standards

**User Data Handling:**
- What data can we collect?
- Where can we store it?
- How long can we retain it?
- Cookie consent requirements?

### 5. Browser Support
**Minimum supported browsers:**
- Chrome: [version]
- Firefox: [version]
- Safari: [version]
- Edge: [version]
- Mobile browsers: [requirements]

**Graceful degradation:**
- Fallback for older browsers?
- Progressive enhancement approach?

### 6. Accessibility Requirements
**Standards:**
- WCAG 2.1 Level AA compliance (minimum)
- Keyboard navigation
- Screen reader compatibility
- Color contrast requirements
- Focus management
- ARIA labels and roles

---

## WordPress-Specific Considerations

### Plugin Architecture

**Best Practices:**
```
wp-content/plugins/mc-tool-name/
├── mc-tool-name.php              # Main plugin file
├── includes/
│   ├── class-activator.php       # Plugin activation
│   ├── class-deactivator.php     # Plugin deactivation
│   ├── class-shortcode.php       # Shortcode handler
│   ├── class-admin.php           # Admin panel
│   └── class-rest-api.php        # REST endpoints (if needed)
├── admin/
│   ├── css/
│   ├── js/
│   └── partials/                 # Admin views
├── public/
│   ├── css/
│   ├── js/
│   └── partials/                 # Frontend views
└── assets/                       # Images, fonts, etc.
```

### Enqueue Strategy
```php
// Only load scripts when shortcode is present
function mc_tool_enqueue_scripts() {
    global $post;
    if( is_a( $post, 'WP_Post' ) && has_shortcode( $post->post_content, 'mc_tool_shortcode') ) {
        wp_enqueue_script(
            'mc-tool-app',
            plugins_url('public/js/app.js', __FILE__),
            array('jquery'), // Dependencies
            '1.0.0',
            true // Load in footer
        );

        // Pass WordPress data to JavaScript
        wp_localize_script('mc-tool-app', 'mcToolData', array(
            'ajaxUrl' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('mc_tool_nonce'),
        ));
    }
}
add_action('wp_enqueue_scripts', 'mc_tool_enqueue_scripts');
```

### Data Storage Options

**Option 1: No Server Storage (Client-side only)**
- Pros: Privacy-first, no database overhead
- Cons: Can't resume sessions, no analytics on abandonment
- Use: Session storage / Local storage

**Option 2: WordPress Database (Custom Tables)**
```sql
CREATE TABLE wp_mc_tool_sessions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    session_id VARCHAR(255) NOT NULL,
    user_data TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX (session_id),
    INDEX (created_at)
);
```

**Option 3: WordPress Options/Transients API**
- For small amounts of data
- Good for temporary storage
- Automatic cleanup

**Option 4: WordPress Post Meta**
- If creating "result" posts
- Good for user-saveable results

### REST API Endpoints

```php
// Register custom REST route
add_action('rest_api_init', function () {
    register_rest_route('mc-tool/v1', '/calculate', array(
        'methods' => 'POST',
        'callback' => 'mc_tool_calculate_scenarios',
        'permission_callback' => '__return_true', // Adjust as needed
        'args' => array(
            'property_value' => array(
                'required' => true,
                'validate_callback' => function($param) {
                    return is_numeric($param);
                }
            ),
            // ... other args
        )
    ));
});
```

### Admin Panel Integration

**Settings Page:**
```php
// Add admin menu
add_action('admin_menu', function() {
    add_options_page(
        'MC Tool Settings',
        'MC Tool',
        'manage_options',
        'mc-tool-settings',
        'mc_tool_settings_page'
    );
});

// Settings API
add_action('admin_init', function() {
    register_setting('mc_tool_options', 'mc_tool_settings');

    add_settings_section(
        'mc_tool_main_section',
        'Main Settings',
        null,
        'mc-tool-settings'
    );

    add_settings_field(
        'mc_tool_interest_rate',
        'Default Interest Rate',
        'mc_tool_interest_rate_callback',
        'mc-tool-settings',
        'mc_tool_main_section'
    );
});
```

---

## Integration Requirements

### CRM Integration
**Need to determine:**
- Which CRM system? (Salesforce, HubSpot, custom)
- API authentication method
- Data mapping (form fields → CRM fields)
- Lead scoring/qualification logic
- Error handling (what if API is down?)
- Retry logic

**Example Flow:**
```
User completes tool → Clicks "Speak to Broker"
    ↓
Lead capture form → Validate inputs
    ↓
WordPress AJAX → Process form
    ↓
Store in WP DB → Send to CRM API
    ↓
Confirmation email → User + Broker notification
```

### Analytics Integration

**Events to Track:**
- Tool loaded
- Tool started (first interaction)
- Each step completed
- Drop-off points
- Completion
- CTA clicks
- Lead submissions

**Implementation Options:**
1. Google Tag Manager (dataLayer pushes)
2. Google Analytics 4 (custom events)
3. Custom analytics (API calls)

**Example GTM Integration:**
```javascript
window.dataLayer = window.dataLayer || [];
dataLayer.push({
    'event': 'mc_tool_interaction',
    'tool_name': 'scenario_modeller',
    'action': 'step_completed',
    'step': 'financial_inputs',
    'value': stepNumber
});
```

### Email Service Integration
**For sending results/PDFs:**
- Use WordPress wp_mail() function?
- Third-party service (SendGrid, Mailgun)?
- Transactional email templates
- Attachment handling (PDF generation)

---

## Development Workflow

### Local Development
```bash
# Recommended setup
1. Local WordPress environment (Local by Flywheel, MAMP, Docker)
2. Plugin development in wp-content/plugins/
3. Version control (Git)
4. Branch strategy (main, develop, feature/*)
```

### Build Process
```json
// package.json example
{
  "scripts": {
    "dev": "webpack --mode development --watch",
    "build": "webpack --mode production",
    "lint": "eslint src/",
    "test": "jest"
  }
}
```

### Testing Strategy
1. **Unit Tests**: JavaScript calculation functions
2. **Integration Tests**: WordPress plugin activation/deactivation
3. **E2E Tests**: User flows (Cypress, Playwright)
4. **Browser Tests**: Cross-browser compatibility
5. **Accessibility Tests**: Axe, WAVE
6. **Performance Tests**: Lighthouse, WebPageTest

### Deployment Process
1. Code review
2. Testing in staging environment
3. QA approval
4. Deploy to production
5. Smoke tests
6. Monitor analytics/errors

---

## Performance Optimization

### JavaScript Optimization
- Code splitting (load only what's needed)
- Tree shaking (remove unused code)
- Minification + uglification
- Lazy loading components
- Debounce/throttle expensive operations

### CSS Optimization
- Critical CSS inline
- Non-critical CSS async
- Remove unused styles
- Minification
- CSS-in-JS considerations

### Asset Optimization
- Image optimization (WebP, lazy loading)
- Font optimization (subset, swap)
- SVG optimization
- CDN for static assets

### Caching Strategy
- Browser caching (cache headers)
- WordPress object caching
- Page caching (WP Rocket, etc.)
- API response caching

---

## Security Checklist

- [ ] Sanitize all user inputs
- [ ] Validate on server-side (not just client)
- [ ] Use WordPress nonces for AJAX requests
- [ ] Escape output (prevent XSS)
- [ ] Use prepared statements (prevent SQL injection)
- [ ] Implement rate limiting (prevent abuse)
- [ ] HTTPS only
- [ ] Content Security Policy headers
- [ ] Regular dependency updates
- [ ] Security audit before launch

---

## Compliance & Legal

### Privacy Considerations
- [ ] Privacy policy updated
- [ ] Cookie consent (if tracking)
- [ ] Data retention policy
- [ ] User data export capability (GDPR)
- [ ] User data deletion capability (GDPR)
- [ ] Third-party data sharing disclosure

### Disclaimers Required
- [ ] "Estimates only, not financial advice"
- [ ] "Speak to licensed professional"
- [ ] "Terms and conditions apply"
- [ ] "Results may vary"
- [ ] Methodology transparency

---

## Open Technical Questions

1. What WordPress version is running on realestate.com.au?
2. What are the existing page load performance budgets?
3. Which CRM system needs integration?
4. Are there existing API rate limits to consider?
5. What's the deployment process (FTP? Git? CI/CD)?
6. Are there staging/dev environments available?
7. Who handles WordPress admin access?
8. What's the approval process for new plugins?
9. Are there existing coding standards to follow?
10. What monitoring/error tracking is in place?

---

## Next Steps

1. **Discovery Meeting**: Answer open questions above
2. **Environment Access**: Get staging WordPress environment
3. **Technical Audit**: Review existing site setup
4. **Proof of Concept**: Build minimal plugin to test integration
5. **Architecture Review**: Validate approach with stakeholders
