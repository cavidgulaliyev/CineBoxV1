package org.cinebox.cineboxy.enums;

public enum Status {
    WATCHED("WATCHED"),
    WATCHING("WATCHING"),
    PLAN_TO_WATCH("PLAN_TO_WATCH");

   private final String status;

    Status(String status) {
    this.status=status;
    }

    public String getStatus(){
        return status;
    }
}
