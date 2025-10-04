import { type ReactNode } from 'react';
import Dropzone, { type DropzoneProps } from 'react-dropzone';

export interface FileDropAreaProps extends DistributiveOmit<DropzoneProps, 'children'> {
  children: ReactNode;
}

const FileDropArea = ({ children, ...props }: FileDropAreaProps) => {
  return (
    <Dropzone {...props} multiple={false}>
      {({ getRootProps, getInputProps }) => (
        <div {...getRootProps()}>
          <input {...getInputProps()} />
          {children}
        </div>
      )}
    </Dropzone>
  );
};

export default FileDropArea;
