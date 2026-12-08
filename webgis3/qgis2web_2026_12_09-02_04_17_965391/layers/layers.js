var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_KEC_LOMBOK_PolygonToLine_1 = new ol.format.GeoJSON();
var features_KEC_LOMBOK_PolygonToLine_1 = format_KEC_LOMBOK_PolygonToLine_1.readFeatures(json_KEC_LOMBOK_PolygonToLine_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KEC_LOMBOK_PolygonToLine_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KEC_LOMBOK_PolygonToLine_1.addFeatures(features_KEC_LOMBOK_PolygonToLine_1);
var lyr_KEC_LOMBOK_PolygonToLine_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KEC_LOMBOK_PolygonToLine_1, 
                style: style_KEC_LOMBOK_PolygonToLine_1,
                popuplayertitle: 'KEC_LOMBOK_PolygonToLine',
                interactive: true,
                title: '<img src="styles/legend/KEC_LOMBOK_PolygonToLine_1.png" /> KEC_LOMBOK_PolygonToLine'
            });
var format_KAB_LOMBOK_PolygonToLine_2 = new ol.format.GeoJSON();
var features_KAB_LOMBOK_PolygonToLine_2 = format_KAB_LOMBOK_PolygonToLine_2.readFeatures(json_KAB_LOMBOK_PolygonToLine_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KAB_LOMBOK_PolygonToLine_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KAB_LOMBOK_PolygonToLine_2.addFeatures(features_KAB_LOMBOK_PolygonToLine_2);
var lyr_KAB_LOMBOK_PolygonToLine_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KAB_LOMBOK_PolygonToLine_2, 
                style: style_KAB_LOMBOK_PolygonToLine_2,
                popuplayertitle: 'KAB_LOMBOK_PolygonToLine',
                interactive: true,
                title: '<img src="styles/legend/KAB_LOMBOK_PolygonToLine_2.png" /> KAB_LOMBOK_PolygonToLine'
            });
var format_JALAN_lombok_3 = new ol.format.GeoJSON();
var features_JALAN_lombok_3 = format_JALAN_lombok_3.readFeatures(json_JALAN_lombok_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JALAN_lombok_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JALAN_lombok_3.addFeatures(features_JALAN_lombok_3);
var lyr_JALAN_lombok_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JALAN_lombok_3, 
                style: style_JALAN_lombok_3,
                popuplayertitle: 'JALAN_lombok',
                interactive: true,
                title: '<img src="styles/legend/JALAN_lombok_3.png" /> JALAN_lombok'
            });
var format_PariwisataLombok2_4 = new ol.format.GeoJSON();
var features_PariwisataLombok2_4 = format_PariwisataLombok2_4.readFeatures(json_PariwisataLombok2_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PariwisataLombok2_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PariwisataLombok2_4.addFeatures(features_PariwisataLombok2_4);
var lyr_PariwisataLombok2_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PariwisataLombok2_4, 
                style: style_PariwisataLombok2_4,
                popuplayertitle: 'Pariwisata Lombok 2',
                interactive: true,
    title: 'Pariwisata Lombok 2<br />\
    <img src="styles/legend/PariwisataLombok2_4_0.png" /> Air Terjun Sindeng Gile<br />\
    <img src="styles/legend/PariwisataLombok2_4_1.png" /> Bandara Internasional Lombok<br />\
    <img src="styles/legend/PariwisataLombok2_4_2.png" /> Dermaga Pelabuhan Lembar<br />\
    <img src="styles/legend/PariwisataLombok2_4_3.png" /> Gili  Trawangan<br />\
    <img src="styles/legend/PariwisataLombok2_4_4.png" /> Gili Air<br />\
    <img src="styles/legend/PariwisataLombok2_4_5.png" /> Gili Meno<br />\
    <img src="styles/legend/PariwisataLombok2_4_6.png" /> Hutan Wisata Pusuk<br />\
    <img src="styles/legend/PariwisataLombok2_4_7.png" /> Medana Resort<br />\
    <img src="styles/legend/PariwisataLombok2_4_8.png" /> Pangkalan Cidomo Pelabuhan Bangsal<br />\
    <img src="styles/legend/PariwisataLombok2_4_9.png" /> Pantai Batu Bolong<br />\
    <img src="styles/legend/PariwisataLombok2_4_10.png" /> Pantai Batu Layar<br />\
    <img src="styles/legend/PariwisataLombok2_4_11.png" /> Pantai Krandangan<br />\
    <img src="styles/legend/PariwisataLombok2_4_12.png" /> Pantai Medana<br />\
    <img src="styles/legend/PariwisataLombok2_4_13.png" /> Pelabuhan Bangsal<br />\
    <img src="styles/legend/PariwisataLombok2_4_14.png" /> Pelabuhan Tawun, Sekotong<br />\
    <img src="styles/legend/PariwisataLombok2_4_15.png" /> Pintu Masuk Air Terjun Sindeng Gile<br />\
    <img src="styles/legend/PariwisataLombok2_4_16.png" /> Pintu Masuk Tiu Pupus<br />\
    <img src="styles/legend/PariwisataLombok2_4_17.png" /> Tiu Kelep<br />\
    <img src="styles/legend/PariwisataLombok2_4_18.png" /> Tiu Kertagangga<br />\
    <img src="styles/legend/PariwisataLombok2_4_19.png" /> Tiu Pupus<br />' });

lyr_GoogleTerrain_0.setVisible(true);lyr_KEC_LOMBOK_PolygonToLine_1.setVisible(true);lyr_KAB_LOMBOK_PolygonToLine_2.setVisible(true);lyr_JALAN_lombok_3.setVisible(true);lyr_PariwisataLombok2_4.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_KEC_LOMBOK_PolygonToLine_1,lyr_KAB_LOMBOK_PolygonToLine_2,lyr_JALAN_lombok_3,lyr_PariwisataLombok2_4];
lyr_KEC_LOMBOK_PolygonToLine_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Length': 'Shape_Length', });
lyr_KAB_LOMBOK_PolygonToLine_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Length': 'Shape_Length', });
lyr_JALAN_lombok_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Length': 'Shape_Length', });
lyr_PariwisataLombok2_4.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'no_': 'no_', 'nama_objek': 'Nama tempat', 'jenis_obje': 'Jenis objek', 'koordinat': 'koordinat', 'y1': 'y1', 'y2': 'y2', 'y3': 'y3', 'y': 'y', 'x1': 'x1', 'x2': 'x2', 'x3': 'x3', 'x': 'x', 'alamat': 'Alamat', 'deskripsi': 'deskripsi', });
lyr_KEC_LOMBOK_PolygonToLine_1.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'LEFT_FID': 'Hidden', 'RIGHT_FID': 'Hidden', 'Shape_Length': 'Hidden', });
lyr_KAB_LOMBOK_PolygonToLine_2.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'LEFT_FID': 'Hidden', 'RIGHT_FID': 'Hidden', 'Shape_Length': 'Hidden', });
lyr_JALAN_lombok_3.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'NAMRJL': 'Hidden', 'KONRJL': 'Hidden', 'MATRJL': 'Hidden', 'FGSRJL': 'Hidden', 'UTKRJL': 'Hidden', 'TOLRJL': 'Hidden', 'WLYRJL': 'Hidden', 'AUTRJL': 'Hidden', 'KLSRJL': 'Hidden', 'SPCRJL': 'Hidden', 'JPARJL': 'Hidden', 'ARHRJL': 'Hidden', 'STARJL': 'Hidden', 'KLLRJL': 'Hidden', 'MEDRJL': 'Hidden', 'LOCRJL': 'Hidden', 'JARRJL': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Leng': 'Hidden', 'Shape_Length': 'Hidden', });
lyr_PariwisataLombok2_4.set('fieldImages', {'fid': 'Hidden', 'objectid': 'Hidden', 'no_': 'Hidden', 'nama_objek': '', 'jenis_obje': '', 'koordinat': 'Hidden', 'y1': 'Hidden', 'y2': 'Hidden', 'y3': 'Hidden', 'y': 'Hidden', 'x1': 'Hidden', 'x2': 'Hidden', 'x3': 'Hidden', 'x': 'Hidden', 'alamat': '', 'deskripsi': 'Hidden', });
lyr_KEC_LOMBOK_PolygonToLine_1.set('fieldLabels', {});
lyr_KAB_LOMBOK_PolygonToLine_2.set('fieldLabels', {});
lyr_JALAN_lombok_3.set('fieldLabels', {});
lyr_PariwisataLombok2_4.set('fieldLabels', {'nama_objek': 'inline label - visible with data', 'jenis_obje': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PariwisataLombok2_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});