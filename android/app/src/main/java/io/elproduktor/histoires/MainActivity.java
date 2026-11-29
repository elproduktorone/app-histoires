package io.elproduktor.histoires;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Le Grand Arbre aux Histoires, sans Chrome.
 * - Ouvre le site en ligne dans une WebView intégrée : son service worker garde la page et la voix,
 *   et récupère tout seul les nouvelles histoires quand il y a internet.
 * - Si rien n'est encore gardé et qu'il n'y a pas d'internet : ouvre la copie intégrée à l'appli.
 * - Aucun autre site ne peut s'ouvrir.
 */
public class MainActivity extends Activity {
    static final String HOTE = "histoires.62-77-157-118.sslip.io";
    static final String EN_LIGNE = "https://" + HOTE + "/";
    static final String INTEGRE = "file:///android_asset/site/index.html";

    WebView web;
    boolean surCopie = false;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        web.setBackgroundColor(0xFFEEF5E9);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        s.setSupportMultipleWindows(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOTE.equals(u.getHost()) || "file".equals(u.getScheme())) return false;
                return true; // tout autre site est bloqué
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame() && !surCopie) {
                    surCopie = true;
                    v.loadUrl(INTEGRE);
                }
            }
        });

        if (saved != null) web.restoreState(saved);
        else web.loadUrl(EN_LIGNE);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }
}
