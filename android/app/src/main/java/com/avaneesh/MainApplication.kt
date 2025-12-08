package com.asifuniversal

import android.app.Application
import android.util.Log
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.load
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import com.facebook.react.defaults.DefaultReactNativeHost
import com.facebook.react.flipper.ReactNativeFlipper
import com.facebook.soloader.SoLoader
import com.facebook.react.modules.network.OkHttpClientProvider
import com.facebook.react.modules.network.ReactCookieJarContainer
import okhttp3.OkHttpClient
import java.security.SecureRandom
import java.security.cert.X509Certificate
import java.util.concurrent.TimeUnit
import javax.net.ssl.SSLContext
import javax.net.ssl.TrustManager
import javax.net.ssl.X509TrustManager
import javax.net.ssl.HostnameVerifier

class MainApplication : Application(), ReactApplication {

  override val reactNativeHost: ReactNativeHost =
    object : DefaultReactNativeHost(this) {

      override fun getPackages(): List<ReactPackage> =
        PackageList(this).packages

      override fun getJSMainModuleName(): String = "index"

      override fun getUseDeveloperSupport(): Boolean = BuildConfig.DEBUG

      override val isNewArchEnabled: Boolean = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED
      override val isHermesEnabled: Boolean = BuildConfig.IS_HERMES_ENABLED
    }

  override val reactHost: ReactHost
    get() = getDefaultReactHost(applicationContext, reactNativeHost)

  override fun onCreate() {
    super.onCreate()

    if (BuildConfig.DEBUG) {
      installSSLBypass()
    }

    SoLoader.init(this, false)

    if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
      load()
    }

    ReactNativeFlipper.initializeFlipper(
      this,
      reactNativeHost.reactInstanceManager
    )
  }

  private fun installSSLBypass() {
    try {
      val trustAllCerts = arrayOf<TrustManager>(
        object : X509TrustManager {
          override fun checkClientTrusted(
            chain: Array<X509Certificate>,
            authType: String
          ) {}

          override fun checkServerTrusted(
            chain: Array<X509Certificate>,
            authType: String
          ) {}

          override fun getAcceptedIssuers(): Array<X509Certificate> = arrayOf()
        }
      )

      val sslContext = SSLContext.getInstance("TLS")
      sslContext.init(null, trustAllCerts, SecureRandom())

      val okHttpClient = OkHttpClient.Builder()
        .sslSocketFactory(
          sslContext.socketFactory,
          trustAllCerts[0] as X509TrustManager
        )
        .hostnameVerifier(HostnameVerifier { _, _ -> true })
        .cookieJar(ReactCookieJarContainer())
        .connectTimeout(30, TimeUnit.SECONDS)
        .readTimeout(30, TimeUnit.SECONDS)
        .writeTimeout(30, TimeUnit.SECONDS)
        .build()

      OkHttpClientProvider.setOkHttpClientFactory {
        okHttpClient
      }

      Log.d("SSL_BYPASS", "✅ SSL bypass ENABLED (DEBUG only)")

    } catch (e: Exception) {
      Log.e("SSL_BYPASS", "❌ SSL bypass FAILED", e)
    }
  }
}
