import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { FileLoader, UploadAdapter } from "@ckeditor/ckeditor5-upload";
import { createUploadUrlDocument } from "@mfc/helpers/api/course";
import { validateFileSize } from "@mfc/helpers/utils/chat";
import { uploadToGoogleStorageDocument } from "@mfc/helpers/utils/course";
import { useEffect } from "react";

function CustomEditor({
  attribute,
  dataAttribute,
  data,
  setData,
  initialData,
  placeholder,
}: any) {
  useEffect(() => {}, [dataAttribute]);
  function uploadAdapter(loader: FileLoader): UploadAdapter {
    return {
      upload: () => {
        return new Promise(async (resolve, reject) => {
          try {
            const file = await loader.file;
            if (!file) return;
            validateFileSize(file);
            const { data } = await createUploadUrlDocument({
              originalFileName: file.name,
              contentType: file.type,
              size: file.size.toString(),
            });
            if (data?.data?.url) {
              const { headers, uploadUrl, url } = data?.data;
              await uploadToGoogleStorageDocument(file, uploadUrl, headers);
            }
            resolve({
              default: data?.data?.previewUrl || "",
            });
          } catch (error) {}
        });
      },
      abort: () => { },
    };
  }

  function uploadPlugin(editor: any) {
    editor.plugins.get("FileRepository").createUploadAdapter = (
      loader: any
    ) => {
      return uploadAdapter(loader);
    };
  }
  return (
    <div className={"no-tailwindcss-base z-40"}>
    <CKEditor
      editor={ClassicEditor}
      config={{
        extraPlugins: [uploadPlugin],
        placeholder: placeholder,
      }}
      data={dataAttribute}
      onChange={(event, editor) => {
        const data = editor.getData();
        setData((prev: any) => ({ ...prev, [attribute]: data }));
      }}
    />
    </div>
  );
}

export default CustomEditor;
