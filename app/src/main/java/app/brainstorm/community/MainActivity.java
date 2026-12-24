package app.brainstorm.community;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebSettings;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebChromeClient;
import java.io.ByteArrayInputStream;

public final class MainActivity extends Activity {
    private WebView view;
    private static final String ENTRY = "file:///android_asset/index.html";
    private static boolean localAsset(String address) {
        return address != null && address.startsWith("file:///android_asset/")
            && !address.contains("..") && !address.contains("%");
    }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        view = new WebView(this);
        WebSettings web = view.getSettings();
        web.setJavaScriptEnabled(true);
        web.setDomStorageEnabled(true);
        web.setAllowFileAccess(false);
        web.setAllowContentAccess(false);
        web.setBlockNetworkLoads(true);
        web.setJavaScriptCanOpenWindowsAutomatically(false);
        web.setSupportMultipleWindows(false);
        web.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        view.setWebChromeClient(new WebChromeClient());
        view.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                return !localAsset(request.getUrl().toString());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest request) {
                return localAsset(request.getUrl().toString()) ? null :
                    new WebResourceResponse("text/plain", "UTF-8", new ByteArrayInputStream(new byte[0]));
            }
        });
        // No native JavaScript bridge, network permission, alarm scheduler or shared-storage access.
        setContentView(view);
        view.loadUrl(ENTRY);
    }
    @Override protected void onDestroy() {
        if (view != null) { view.stopLoading(); view.destroy(); view = null; }
        super.onDestroy();
    }
}
