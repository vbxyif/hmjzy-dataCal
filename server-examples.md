# 服务器部署示例

这里提供几种常见服务器的部署配置示例。

## Nginx 配置

```nginx
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name your-domain.com;

    # SSL 配置
    ssl_certificate /path/to/ssl/cert.pem;
    ssl_certificate_key /path/to/ssl/key.pem;

    # 安全头
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";

    # 扩展目录
    location /trpg-character-manager/ {
        root /var/www/html;
        index index.html;
        
        # 静态文件缓存
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
        
        # 确保manifest.json正确返回
        location = /trpg-character-manager/manifest.json {
            add_header Content-Type application/json;
        }
    }
}
```

## Apache 配置

```apache
<VirtualHost *:443>
    ServerName your-domain.com
    DocumentRoot /var/www/html

    # SSL 配置
    SSLEngine on
    SSLCertificateFile /path/to/ssl/cert.pem
    SSLCertificateKeyFile /path/to/ssl/key.pem

    # 扩展目录
    <Directory "/var/www/html/trpg-character-manager">
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
        
        # 确保JSON文件正确服务
        <IfModule mime_module>
            AddType application/json .json
        </IfModule>
    </Directory>

    # 重写规则
    RewriteEngine On
    RewriteCond %{HTTPS} off
    RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</VirtualHost>
```

## Node.js Express 服务器

```javascript
const express = require('express');
const https = require('https');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// SSL 证书
const options = {
  key: fs.readFileSync('/path/to/ssl/key.pem'),
  cert: fs.readFileSync('/path/to/ssl/cert.pem')
};

// 静态文件服务
app.use('/trpg-character-manager', express.static(path.join(__dirname, 'trpg-character-manager'));

// 确保JSON文件正确返回
app.get('/trpg-character-manager/manifest.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'trpg-character-manager', 'manifest.json'));
});

// 启动HTTPS服务器
https.createServer(options, app).listen(PORT, () => {
  console.log(`TRPG Character Manager 运行在 https://localhost:${PORT}`);
});
```

## Docker 部署

### Dockerfile
```dockerfile
FROM nginx:alpine

# 复制扩展文件
COPY trpg-character-manager /usr/share/nginx/html/trpg-character-manager

# 复制Nginx配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 443

# 启动Nginx
CMD ["nginx", "-g", "daemon off;"]
```

### docker-compose.yml
```yaml
version: '3.8'

services:
  trpg-extension:
    build: .
    ports:
      - "443:443"
    volumes:
      - ./ssl:/etc/nginx/ssl:ro
    restart: unless-stopped
```

## 本地测试服务器

### Python 3
```bash
# 进入扩展目录
cd trpg-character-manager

# 启动HTTPS服务器（需要证书）
python3 -m http.server 8000 --bind 0.0.0.0
```

### 使用 ngrok 进行测试
```bash
# 安装 ngrok
npm install -g ngrok

# 启动本地服务器
python3 -m http.server 8000

# 在另一个终端启动 ngrok
ngrok http 8000

# 使用 ngrok 提供的 HTTPS URL
```

## 部署检查清单

- [ ] 获取SSL证书（Let's Encrypt免费证书）
- [ ] 配置Web服务器
- [ ] 上传扩展文件
- [ ] 测试HTTPS访问
- [ ] 验证manifest.json
- [ ] 在Owlbear Rodeo中测试

## SSL证书获取

### 使用 Let's Encrypt
```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d your-domain.com

# 自动续期
sudo crontab -e
# 添加: 0 12 * * * /usr/bin/certbot renew --quiet
```

## 故障排除

### 混合内容警告
确保所有资源都通过HTTPS加载，包括：
- manifest.json
- 所有JavaScript文件
- 所有CSS文件
- 所有图片资源

### CORS 问题
如果需要跨域访问，添加以下头：
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```