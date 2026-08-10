// src/utils/youtube.js
// Small helper: converts a normal YouTube link into an embeddable link.
//
// Handles links like:
//   https://www.youtube.com/watch?v=VIDEO_ID
//   https://youtu.be/VIDEO_ID
//
// and turns them into:
//   https://www.youtube.com/embed/VIDEO_ID

export const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";

  let videoId = "";

  if (url.includes("watch?v=")) {
    // grab everything after "v=" and stop at "&" if there are extra params
    videoId = url.split("watch?v=")[1].split("&")[0];
  } else if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("/embed/")) {
    // already an embed link, just use it as-is
    return url;
  }

  return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
};
