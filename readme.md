# 1.修改springboot中的数据库和minio配置
minio:
endpoint: #你的minio地址
accessKey: #你的minio的accessKey
secretKey: #你的minio的secretKey
bucketName: #你的minio的bucketName

# 2.修改微信小程序的配置
manifest.json中的
appid修改为你的appid
mp-weixin修改为你的微信appid

# 3.运行项目
后端直接在idea中启动
前端在Hbuilder中启动