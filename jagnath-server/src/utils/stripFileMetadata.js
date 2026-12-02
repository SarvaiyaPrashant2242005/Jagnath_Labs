/**
 * Centralized download metadata-cleaning utility.
 * Strips embedded PDF CreationDate / ModDate / XMP timestamp metadata
 * while preserving byte length (to keep PDF xref offsets intact).
 */
function stripPdfDateMetadata(buffer) {
  if (!Buffer.isBuffer(buffer)) return buffer;
  let content = buffer.toString('latin1');

  // Blank /CreationDate (...) and /ModDate (...) preserving exact byte length
  content = content.replace(/(\/(?:CreationDate|ModDate)\s*\()([^)]*)(\))/g, (_, p1, val, p3) => {
    return `${p1}${' '.repeat(val.length)}${p3}`;
  });

  // Blank XMP CreateDate / ModifyDate / MetadataDate preserving exact byte length
  content = content.replace(/(<xmp:(?:CreateDate|ModifyDate|MetadataDate)>)([^<]*)(<\/xmp:(?:CreateDate|ModifyDate|MetadataDate)>)/g, (_, p1, val, p3) => {
    return `${p1}${' '.repeat(val.length)}${p3}`;
  });

  return Buffer.from(content, 'latin1');
}

/**
 * Express middleware to strip Last-Modified headers from downloadable responses.
 */
function stripDownloadHeadersMiddleware(req, res, next) {
  const origSetHeader = res.setHeader.bind(res);
  res.setHeader = (name, value) => {
    if (String(name).toLowerCase() === 'last-modified') {
      return res;
    }
    return origSetHeader(name, value);
  };
  next();
}

module.exports = {
  stripPdfDateMetadata,
  stripDownloadHeadersMiddleware
};
