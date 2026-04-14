package com.publicservice.model.dto;

import lombok.Data;

@Data
public class UserUpdateRequest {
    private String firstName;
    private String lastName;
    private String mobile;
    private String district;
}
