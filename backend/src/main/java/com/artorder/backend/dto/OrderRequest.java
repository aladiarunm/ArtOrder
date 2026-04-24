package com.artorder.backend.dto;

import lombok.Data;

@Data
public class OrderRequest {
    private Long   artistId;
    private String address;
    private String driveLink;
    private String note;
}