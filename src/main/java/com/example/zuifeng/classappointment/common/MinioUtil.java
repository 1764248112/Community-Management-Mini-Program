package com.example.zuifeng.classappointment.common;

import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.Resource;
import java.util.UUID;

@Component
public class MinioUtil {

    @Resource
    private MinioClient minioClient;

    @Value("${minio.bucketName}")
    private String bucketName;

    @Value("${minio.endpoint}")
    private String endpoint;

    /**
     * 上传图片（按 type 分文件夹：avatar/cover 等）
     * @param file 上传的文件
     * @param type 文件夹类型：avatar / cover
     * @return 可直接访问的图片URL
     */
    public String uploadImage(MultipartFile file, String type) throws Exception {
        // 1. 生成唯一文件名
        String originalFilename = file.getOriginalFilename();
        String suffix = originalFilename.substring(originalFilename.lastIndexOf("."));
        String fileName = UUID.randomUUID() + suffix;

        // 2. 拼接文件路径：avatar/uuid.jpg 或 cover/uuid.jpg
        String objectName = type + "/" + fileName;

        // 3. 上传到 MinIO（自动创建目录）
        minioClient.putObject(
                PutObjectArgs.builder()
                        .bucket(bucketName)
                        .object(objectName)  // 关键：带目录
                        .stream(file.getInputStream(), file.getSize(), -1)
                        .contentType(file.getContentType())
                        .build()
        );

        // 4. 返回完整访问路径
        return endpoint + "/" + bucketName + "/" + objectName;
    }
}
