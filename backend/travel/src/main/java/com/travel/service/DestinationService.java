package com.travel.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.stereotype.Service;

import com.travel.model.Destination;

@Service
public class DestinationService {

        public List<Destination> getAllDestinations() {
                return Arrays.asList(
                                // Europe
                                new Destination("Paris", "France",
                                                "https://images.unsplash.com/photo-1499856871958-5b9357b2c593?w=800&q=80"),
                                new Destination("Rome", "Italy",
                                                "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80"),
                                new Destination("Barcelona", "Spain",
                                                "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80"),
                                new Destination("Amsterdam", "Netherlands",
                                                "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=800&q=80"),
                                new Destination("Prague", "Czech Republic",
                                                "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=800&q=80"),
                                new Destination("Vienna", "Austria",
                                                "https://images.unsplash.com/photo-1516550135131-fe3dcb0bedc4?w=800&q=80"),
                                new Destination("Santorini", "Greece",
                                                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80"),
                                new Destination("Zurich", "Switzerland",
                                                "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=800&q=80"),
                                new Destination("Lisbon", "Portugal",
                                                "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=800&q=80"),
                                new Destination("London", "United Kingdom",
                                                "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80"),

                                // Asia
                                new Destination("Tokyo", "Japan",
                                                "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80"),
                                new Destination("Bali", "Indonesia",
                                                "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80"),
                                new Destination("Bangkok", "Thailand",
                                                "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80"),
                                new Destination("Singapore", "Singapore",
                                                "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?w=800&q=80"),
                                new Destination("Seoul", "South Korea",
                                                "https://images.unsplash.com/photo-1601621915196-2621bfb0cd6e?w=800&q=80"),
                                new Destination("Dubai", "UAE",
                                                "https://images.unsplash.com/photo-1549921296-bc643ead1e65?w=800&q=80"),
                                new Destination("Maldives", "Maldives",
                                                "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80"),
                                new Destination("Kyoto", "Japan",
                                                "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80"),

                                // India
                                new Destination("Agra", "India",
                                                "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80"),
                                new Destination("Jaipur", "India",
                                                "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80"),
                                new Destination("Mumbai", "India",
                                                "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80"),
                                new Destination("Delhi", "India",
                                                "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80"),
                                new Destination("Goa", "India",
                                                "https://images.unsplash.com/photo-1587922546307-776227941871?w=800&q=80"),
                                new Destination("Varanasi", "India",
                                                "https://images.unsplash.com/photo-1561361058-c24e02aa752a?w=800&q=80"),
                                new Destination("Kerala", "India",
                                                "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800&q=80"),
                                new Destination("Udaipur", "India",
                                                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80"),
                                new Destination("Amritsar", "India",
                                                "https://images.unsplash.com/photo-1651672539219-5d2c5be47c9c?w=800&q=80"),
                                new Destination("Hyderabad", "India",
                                                "https://images.unsplash.com/photo-1630938697040-f5c39d76fe93?w=800&q=80"),

                                // Americas
                                new Destination("New York", "USA",
                                                "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80"),
                                new Destination("Rio de Janeiro", "Brazil",
                                                "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80"),
                                new Destination("Machu Picchu", "Peru",
                                                "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80"),
                                new Destination("Havana", "Cuba",
                                                "https://images.unsplash.com/photo-1500049242364-5f500807cdd7?w=800&q=80"),
                                new Destination("Mexico City", "Mexico",
                                                "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800&q=80"),
                                new Destination("Buenos Aires", "Argentina",
                                                "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=800&q=80"),
                                new Destination("Vancouver", "Canada",
                                                "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=800&q=80"),

                                // Africa & Oceania
                                new Destination("Sydney", "Australia",
                                                "https://images.unsplash.com/photo-1506973035872-a4a43a44a3f7?w=800&q=80"),
                                new Destination("Cape Town", "South Africa",
                                                "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80"),
                                new Destination("Marrakech", "Morocco",
                                                "https://images.unsplash.com/photo-1597211684565-dca64d72bdfe?w=800&q=80"),
                                new Destination("Cairo", "Egypt",
                                                "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80"),
                                new Destination("Nairobi", "Kenya",
                                                "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800&q=80"));
        }
}
