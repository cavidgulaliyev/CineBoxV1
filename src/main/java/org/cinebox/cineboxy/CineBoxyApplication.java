package org.cinebox.cineboxy;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@EnableFeignClients(basePackages = "org.cinebox.cineboxy.clients")
@SpringBootApplication
public class CineBoxyApplication {

    public static void main(String[] args) {
        SpringApplication.run(CineBoxyApplication.class, args);
    }

}
