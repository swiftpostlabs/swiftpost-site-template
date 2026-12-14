import NextImage, {
  type StaticImageData as NextStaticImageData,
  type ImageProps as NextImageProps,
} from 'next/image';
import { type ImgHTMLAttributes } from 'react';
import { withBasePath } from '../utils/basePath';

export type StaticImageData = NextStaticImageData;

export interface DynamicImageData {
  src: string;
  width?: ImgHTMLAttributes<HTMLImageElement>['width'];
  height?: ImgHTMLAttributes<HTMLImageElement>['height'];
}

export type ImageSourceData = DynamicImageData | NextStaticImageData;

interface Props extends Omit<NextImageProps, 'src' | 'width' | 'height'> {
  source: string | ImageSourceData;
  alt: string;
  width?: number | string;
  height?: number | string;
}

export const isStaticImageData = (
  data: ImageSourceData | string,
): data is StaticImageData => {
  if (typeof data === 'string') {
    return false;
  }
  const { width, height } = data;
  return typeof width === 'number' && typeof height === 'number';
};

const Image: React.FC<Props> = ({ source, alt, width, height, ...rest }) => {
  // An address, or data without both sizes, renders a plain <img>, which Next does not prefix with the base path.
  if (!isStaticImageData(source)) {
    const src = withBasePath(typeof source === 'string' ? source : source.src);
    return <img src={src} alt={alt} width={width} height={height} {...rest} />;
  }

  // Otherwise, safely use Next.js Image
  return <NextImage src={source} alt={alt} {...rest} />;
};

export type ImageProps = Props;
export default Image;
