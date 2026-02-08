# PrefAero Deployment Checklist

Complete checklist for deploying PrefAero to production.

---

## ⚙️ Pre-Deployment

### Database

- [ ] Create production MySQL database
- [ ] Import schema.sql
- [ ] **DO NOT** import test-data.sql in production
- [ ] Set up database backups (automated, daily minimum)
- [ ] Create dedicated database user with limited permissions
- [ ] Test database connection from production environment

### PHP Backend

- [ ] Update `api/config/config.php`:
  - [ ] Set `ENVIRONMENT` to `'production'`
  - [ ] Set `DEV_MODE` to `false`
  - [ ] Update `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`
  - [ ] Generate strong `JWT_SECRET`
  - [ ] Generate strong `PASSWORD_PEPPER`
  - [ ] Update `ALLOWED_ORIGINS` to production domain
- [ ] Disable PHP error display:
  ```php
  error_reporting(0);
  ini_set('display_errors', 0);
  ```
- [ ] Set up error logging to file
- [ ] Test all API endpoints
- [ ] Remove test/debug files

### Frontend

- [ ] Update `.env.production`:
  ```
  NEXT_PUBLIC_API_URL=https://yourdomain.com/api
  ```
- [ ] Build production bundle: `npm run build`
- [ ] Test production build locally: `npm run start`
- [ ] Optimize images and assets
- [ ] Update site metadata (title, description, OG tags)

### Security

- [ ] Enable HTTPS/SSL certificate (Let's Encrypt, Cloudflare, etc.)
- [ ] Force HTTPS redirects
- [ ] Secure session configuration:
  ```php
  session_set_cookie_params([
      'lifetime' => 0,
      'path' => '/',
      'domain' => 'yourdomain.com',
      'secure' => true,      // HTTPS only
      'httponly' => true,    // No JavaScript access
      'samesite' => 'Strict' // CSRF protection
  ]);
  ```
- [ ] Set secure password requirements
- [ ] Implement rate limiting on authentication endpoints
- [ ] Add CAPTCHA to registration (optional)
- [ ] Review and restrict CORS origins
- [ ] Remove default/test admin accounts
- [ ] Change all default passwords

### Configuration Files

- [ ] Create `api/config/config.php` (don't use config.example.php)
- [ ] Add `config.php` to `.gitignore`
- [ ] Create `.env.production`
- [ ] Add `.env.production` to `.gitignore`
- [ ] Review all environment variables

---

## 🚀 Deployment

### Backend Deployment

#### Option A: Shared Hosting (cPanel)

- [ ] Upload files via FTP/SFTP
- [ ] Set correct file permissions:
  - Files: 644
  - Directories: 755
  - config.php: 600 (readable by owner only)
- [ ] Import database via phpMyAdmin
- [ ] Configure PHP version (8.x) in cPanel
- [ ] Set document root to project folder
- [ ] Test API endpoints

#### Option B: VPS/Cloud (DigitalOcean, AWS, etc.)

- [ ] Set up server (Ubuntu 20.04+ recommended)
- [ ] Install requirements:
  ```bash
  sudo apt update
  sudo apt install php8.1 php8.1-mysql php8.1-mbstring nginx mysql-server
  ```
- [ ] Configure Nginx/Apache
- [ ] Set up firewall (UFW)
- [ ] Configure SSL with Certbot
- [ ] Set up process manager (systemd/supervisor)
- [ ] Test API endpoints

### Frontend Deployment

#### Option A: Vercel (Recommended for Next.js)

- [ ] Connect GitHub repository
- [ ] Set environment variables in Vercel dashboard
- [ ] Deploy: `vercel --prod`
- [ ] Configure custom domain
- [ ] Test deployment

#### Option B: Self-Hosted

- [ ] Build: `npm run build`
- [ ] Upload build files
- [ ] Configure web server
- [ ] Start: `npm run start`
- [ ] Set up process manager (PM2):
  ```bash
  pm2 start npm --name "prefaero" -- start
  pm2 save
  pm2 startup
  ```

---

## ✅ Post-Deployment

### Testing

- [ ] Test user registration (customer)
- [ ] Test operator registration
- [ ] Test login/logout
- [ ] Create test enquiry
- [ ] Submit test quote (as operator)
- [ ] Accept quote (as customer)
- [ ] Verify booking creation
- [ ] Test admin functions
- [ ] Check all dashboard pages load
- [ ] Test on mobile devices
- [ ] Test in different browsers (Chrome, Firefox, Safari, Edge)

### Performance

- [ ] Enable Gzip/Brotli compression
- [ ] Set up CDN for static assets
- [ ] Configure browser caching
- [ ] Optimize database queries (add indexes if needed)
- [ ] Monitor server resources (CPU, RAM, disk)
- [ ] Set up application monitoring (optional)

### Monitoring

- [ ] Set up uptime monitoring (UptimeRobot, Pingdom)
- [ ] Configure error logging
- [ ] Set up log rotation
- [ ] Monitor disk space
- [ ] Monitor database size
- [ ] Set up backup verification

### DNS & Domain

- [ ] Point domain to server
- [ ] Configure A/AAAA records
- [ ] Set up www redirect (if applicable)
- [ ] Configure email DNS records (SPF, DKIM, DMARC)
- [ ] Verify SSL certificate

### Email (if implementing notifications)

- [ ] Configure SMTP settings
- [ ] Test transactional emails
- [ ] Set up email templates
- [ ] Configure SPF/DKIM records
- [ ] Test spam score

---

## 🔐 Security Hardening

### Server Level

- [ ] Disable root SSH login
- [ ] Set up SSH keys (disable password auth)
- [ ] Configure firewall (allow only 80, 443, 22)
- [ ] Install fail2ban
- [ ] Keep server updated: `apt update && apt upgrade`
- [ ] Set up automatic security updates

### Application Level

- [ ] Implement request rate limiting
- [ ] Add CSRF protection
- [ ] Sanitize all user inputs
- [ ] Use parameterized queries (already done)
- [ ] Set secure HTTP headers:
  ```
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Strict-Transport-Security: max-age=31536000
  Content-Security-Policy: default-src 'self'
  ```
- [ ] Implement API authentication tokens (optional)

### Database

- [ ] Use non-root database user
- [ ] Restrict database user permissions
- [ ] Change default MySQL port (optional)
- [ ] Enable MySQL SSL (optional)
- [ ] Regular security audits

---

## 📊 Backups

### Database Backups

- [ ] Set up automated daily backups
- [ ] Store backups off-site (S3, Backblaze, etc.)
- [ ] Test backup restoration
- [ ] Keep 30 days of backups minimum
- [ ] Document backup procedures

Example cron job:
```bash
0 2 * * * mysqldump -u user -p'password' prefaero | gzip > /backups/prefaero_$(date +\%Y\%m\%d).sql.gz
```

### File Backups

- [ ] Back up PHP code
- [ ] Back up uploaded files (when implemented)
- [ ] Back up configuration files
- [ ] Test restoration process

---

## 📈 Analytics & Monitoring

- [ ] Set up Google Analytics (optional)
- [ ] Configure error tracking (Sentry, optional)
- [ ] Set up server monitoring (New Relic, DataDog, optional)
- [ ] Monitor API response times
- [ ] Track user registrations
- [ ] Monitor conversion rates (enquiry → booking)

---

## 📝 Documentation

- [ ] Document deployment process
- [ ] Create admin user guide
- [ ] Create operator onboarding guide
- [ ] Document API endpoints (API.md already created)
- [ ] Create troubleshooting guide
- [ ] Document backup/restore procedures

---

## 🎯 First Production Tasks

### Initial Setup

1. [ ] Create first admin account
2. [ ] Configure platform settings
3. [ ] Set commission rates
4. [ ] Set quote expiry hours
5. [ ] Upload company logo/branding

### Content

1. [ ] Update Terms of Service
2. [ ] Update Privacy Policy
3. [ ] Add contact information
4. [ ] Test contact forms (if implemented)
5. [ ] Update "About" page content

### User Management

1. [ ] Invite beta testers (optional)
2. [ ] Create operator approval workflow
3. [ ] Test full user journey
4. [ ] Set up support email inbox

---

## 🚨 Emergency Procedures

### Database Corruption

```bash
# Stop application
# Restore from backup
mysql -u user -p prefaero < backup.sql
# Restart application
```

### Security Breach

1. [ ] Take site offline immediately
2. [ ] Review server logs
3. [ ] Check for unauthorized access
4. [ ] Change all passwords
5. [ ] Restore from clean backup if necessary
6. [ ] Update security measures
7. [ ] Notify affected users (if data breach)

### Server Down

1. [ ] Check server status
2. [ ] Review error logs
3. [ ] Restart services
4. [ ] Check disk space
5. [ ] Scale resources if needed

---

## 📞 Support Contacts

- **Hosting Provider**: ________________
- **Domain Registrar**: ________________
- **SSL Provider**: ________________
- **Database Admin**: ________________
- **Server Admin**: ________________

---

## ✅ Final Checks

Before going live:

- [ ] All items in checklist completed
- [ ] Test accounts removed
- [ ] Development mode disabled
- [ ] HTTPS working correctly
- [ ] All pages load properly
- [ ] Forms submit correctly
- [ ] Emails sending (if configured)
- [ ] Mobile responsive
- [ ] Cross-browser tested
- [ ] Error pages customized (404, 500)
- [ ] Favicon and meta tags set
- [ ] SEO basics configured
- [ ] Legal pages updated
- [ ] Contact information correct
- [ ] Backups working
- [ ] Monitoring active

---

## 🎉 Launch Day

1. [ ] Final backup before launch
2. [ ] Switch DNS to production
3. [ ] Monitor for errors
4. [ ] Test critical flows
5. [ ] Announce launch
6. [ ] Monitor user feedback
7. [ ] Be ready for quick fixes

---

## 📅 Post-Launch

### Week 1
- [ ] Daily monitoring
- [ ] Fix any critical issues
- [ ] Collect user feedback
- [ ] Monitor performance

### Week 2-4
- [ ] Regular monitoring
- [ ] Address minor issues
- [ ] Optimize performance
- [ ] Plan next features

### Ongoing
- [ ] Weekly backups verification
- [ ] Monthly security updates
- [ ] Quarterly security audits
- [ ] Regular performance reviews
- [ ] User feedback review

---

**🚀 Ready for launch!**
