package com.aenexyz.grimreign;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Shows the online game full screen. Links that leave the game open in the browser. */
public class MainActivity extends Activity {
  static final String HOST = "aenexyz.github.io", PATH = "/GrimReign-Shadows-of-Valroth/", GAME = "https://" + HOST + PATH;
  static final String OFFLINE = "<meta name=viewport content='width=device-width'><body style='margin:0;height:100vh;display:grid;place-content:center;justify-items:center;gap:18px;background:#0b0807;color:#e6dac4;font:20px serif;text-align:center'>"
      + "<div>GrimReign needs the internet.<br>Check your connection, then try again.</div><a href='" + GAME + "' style='color:#ecc65c;padding:12px 28px;border:1px solid #6b5543'>Try again</a>";
  WebView web;

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(p);
    }
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(11, 8, 7));
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    web.setWebChromeClient(new WebChromeClient());
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        String path = u.getPath() == null ? "" : u.getPath();
        if ("https".equals(u.getScheme()) && HOST.equals(u.getHost()) && (path.equals(PATH) || path.equals(PATH + "index.html"))) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (Exception e) { /* nothing can open it */ }
        return true;
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (r.isForMainFrame()) v.loadDataWithBaseURL(GAME, OFFLINE, "text/html", "utf-8", null);
      }
    });
    setContentView(web);
    full();
    web.loadUrl(GAME);
  }

  @SuppressWarnings("deprecation") void full() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override public void onWindowFocusChanged(boolean has) { super.onWindowFocusChanged(has); if (has) full(); }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); full(); }
  @Override public boolean onKeyDown(int k, KeyEvent e) { if (k == KeyEvent.KEYCODE_BACK) { moveTaskToBack(true); return true; } return super.onKeyDown(k, e); }
}
