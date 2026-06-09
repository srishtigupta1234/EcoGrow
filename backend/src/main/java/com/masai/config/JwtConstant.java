package com.masai.config;

public class JwtConstant {

    public static final String SECRET_KEY =
            System.getenv("ECOGROW_JWT");

    public static final String JWT_HEADER = "Authorization";
}