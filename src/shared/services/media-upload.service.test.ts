import { api } from "./api";
import { uploadMediaFile } from "./media-upload.service";

describe("media-upload.service", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("uploads file using canonical 'file' FormData field", async () => {
    const mockResponse = {
      url: "/public/media/img.png",
      fileName: "img.png",
      contentType: "image/png",
      sizeBytes: 12,
    };
    const postSpy = jest.spyOn(api, "post").mockResolvedValue({ data: mockResponse });

    const file = new File(["hello-world!"], "cover.png", { type: "image/png" });
    const result = await uploadMediaFile(file);

    expect(postSpy).toHaveBeenCalledTimes(1);
    const [url, body] = postSpy.mock.calls[0];
    expect(url).toBe("/admin/media/upload");
    expect(body).toBeInstanceOf(FormData);
    expect((body as FormData).get("file")).toBe(file);
    expect(result).toEqual(mockResponse);
  });

  it("rejects empty files before calling API", async () => {
    const postSpy = jest.spyOn(api, "post");
    const emptyFile = new File([], "empty.png", { type: "image/png" });

    await expect(uploadMediaFile(emptyFile)).rejects.toThrow("Arquivo invalido");
    expect(postSpy).not.toHaveBeenCalled();
  });
});
