var size = 0;
var placement = 'point';
function categories_PariwisataLombok2_4(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case 'Air Terjun Sindeng Gile':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Bandara Internasional Lombok':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_1.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Dermaga Pelabuhan Lembar':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_2.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Gili  Trawangan':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_3.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Gili Air':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_4.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Gili Meno':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_5.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Hutan Wisata Pusuk':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_6.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Medana Resort':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_7.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pangkalan Cidomo Pelabuhan Bangsal':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_8.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pantai Batu Bolong':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_9.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pantai Batu Layar':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_10.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pantai Krandangan':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_11.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pantai Medana':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_12.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pelabuhan Bangsal':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_13.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pelabuhan Tawun, Sekotong':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_14.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pintu Masuk Air Terjun Sindeng Gile':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_15.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pintu Masuk Tiu Pupus':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_16.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Tiu Kelep':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_17.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Tiu Kertagangga':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_18.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Tiu Pupus':
            return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [140, 140],
                  scale: 0.12857142857142856,
                  anchor: [70.0, 70.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/embedded_19.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_PariwisataLombok2_4 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("nama_objek");
    var labelFont = "7.800000000000001px \'Times New Roman\', sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';
    if (feature.get("nama_objek") !== null) {
        labelText = String(feature.get("nama_objek"));
    }
    
    var style = categories_PariwisataLombok2_4(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};
