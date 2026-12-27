# 尤湖沿网盘

尤湖沿网盘是基于 [Pingvin Share X](https://github.com/smp46/pingvin-share-x) 二次开发的自托管文件存储与分享平台。

本项目保留上游项目的核心文件处理能力，并在此基础上进行中文界面、默认配置和品牌适配。原项目版权及 BSD 2-Clause 许可证声明保留在 `LICENSE` 文件中。

## 功能

- 文件上传、下载与链接分享
- 分块上传，支持大文件传输
- 分享密码、有效期和访问次数限制
- 管理员后台、用户与分享管理
- 本地磁盘存储
- S3 兼容对象存储（可选）
- 简体中文和多语言界面
- 支持 Docker 部署

## 快速启动

需要安装 Docker Engine 和 Docker Compose。先克隆本仓库，再在项目目录执行：

```bash
git clone https://github.com/huqingci1234/pingvin-share-x.git
cd pingvin-share-x
docker compose up -d --build
```

默认访问地址：

```
http://localhost:3000
```

首次启动后按页面提示完成管理员初始化。请立即设置强密码，并确认数据目录已持久化备份。

## 数据持久化

默认 Docker Compose 配置将应用数据保存在当前目录的 `./data`。请勿删除该目录；其中包含数据库和上传文件等运行数据。

## 配置

可以通过管理后台调整应用名称、上传限制、存储方式、分享有效期和安全选项。也可以参考 `config.example.yaml` 使用配置文件。

默认关闭公开注册，避免陌生用户自行创建账号。管理员可在确认安全策略后自行调整。

## 大文件说明

项目采用分块上传机制。实际可上传大小由应用配置、反向代理限制、服务器磁盘空间或对象存储配额共同决定。部署时请同步检查反向代理的请求体大小和超时设置。

## 开源许可与致谢

本项目基于 Pingvin Share X 开发。上游项目地址：

- https://github.com/smp46/pingvin-share-x

原项目采用 BSD 2-Clause License。继续分发源码或二进制时，请保留原作者版权声明、许可证条件和免责声明。详见 [LICENSE](LICENSE)。

## 项目仓库

https://github.com/huqingci1234/pingvin-share-x
