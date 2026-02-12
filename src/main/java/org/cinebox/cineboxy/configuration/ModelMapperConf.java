package org.cinebox.cineboxy.configuration;

import org.cinebox.cineboxy.dao.WatchListEntity;
import org.cinebox.cineboxy.dto.responses.WatchListResponse;
import org.modelmapper.ModelMapper;
import org.modelmapper.PropertyMap;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ModelMapperConf {

    @Bean
    public ModelMapper modelMapper(){
        ModelMapper modelMapper = new ModelMapper();

        modelMapper.getConfiguration()
                .setMatchingStrategy(MatchingStrategies.STRICT)
                .setSkipNullEnabled(true);
        modelMapper.addMappings(new PropertyMap<WatchListEntity, WatchListResponse>() {
            @Override
            protected void configure() {
                map().setMovieId(source.getMovie().getId());
                map().setTmdbId(source.getMovie().getTmdbId());
            }
        });

        return modelMapper;
    }
}
