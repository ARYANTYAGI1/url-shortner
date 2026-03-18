const URL = require('../models/Url');
const { nanoid } = require('nanoid');

module.exports = {
  generateShortUrl: async function (req, res) {
    try {
      const originalUrl = req.body.originalUrl;
      const shortId = nanoid(8);
      const url = new URL({
        originalUrl: originalUrl,
        shortId: shortId,
        createdBy: req.user.id
      })
      await url.save();
      return res.status(201).json({ success: true, message: 'Short Url generated successfully', data: { shortUrl: `${process.env.API_URL}/api/url/${shortId}`}})
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Internal Server Error', data: null })
    }
  },
  redirectToOriginalUrl: async function(req, res) {
    try {
      const shortId = req.params.id;
      const url = await URL.findOneAndUpdate(
        { shortId },
        {
          $inc: { noofClicks: 1 },
          $push: {
            visitHistory: {
              requestIp: req.ip
            }
          }
        },
        { new: true }
      );
      if (!url) {
        return res.status(404).json({
          success: false,
          message: 'Data Not Found',
          data: null
        });
      }
      return res.redirect(url.originalUrl);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        data: null
      });
    }
  },
  getInsights: async function(req, res) {
    try {
      const data = await URL.find({ createdBy: req.user.id}).lean();
      return res.status(200).send({ success: true, message: 'Success', data: data })
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Internal Server Error', data: null })
    }
  }
}