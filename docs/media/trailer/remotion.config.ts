import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setCrf(16);
// Limited-range BT.709, tagged: what players assume for HD. Untagged full-range
// output decodes the brand teal visibly off on most platforms.
Config.setColorSpace('bt709');
