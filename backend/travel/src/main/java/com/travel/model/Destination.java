package com.travel.model;

public class Destination {
    private String name;
    private String country;
    private String imageUrl;

    // Constructor
    public Destination(String name, String country, String imageUrl) {
        this.name = name;
        this.country = country;
        this.imageUrl = imageUrl;
    }

    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
