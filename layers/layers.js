ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([9719509.506356, 2549168.010453, 9720351.188005, 2550019.647811]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_WEBSITE_1 = new ol.format.GeoJSON();
var features_WEBSITE_1 = format_WEBSITE_1.readFeatures(json_WEBSITE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WEBSITE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WEBSITE_1.addFeatures(features_WEBSITE_1);
var lyr_WEBSITE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WEBSITE_1, 
                style: style_WEBSITE_1,
                popuplayertitle: 'WEBSITE',
                interactive: true,
                title: '<img src="styles/legend/WEBSITE_1.png" /> WEBSITE'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_WEBSITE_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_WEBSITE_1];
lyr_WEBSITE_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_WEBSITE_1.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_WEBSITE_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_WEBSITE_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});