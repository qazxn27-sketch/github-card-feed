package com.qazxn27.githubcardfeed;

import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.WindowManager;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        requestHighestRefreshRate();
    }

    /**
     * 请求设备支持的最高刷新率（90/120Hz 等），让卡片滑动跟手。
     * 网页层改不了刷新率，原生壳可以：选 refreshRate 最高的 Display.Mode。
     */
    private void requestHighestRefreshRate() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return;
        try {
            Display display = getWindowManager().getDefaultDisplay();
            Display.Mode[] modes = display.getSupportedModes();
            Display.Mode best = null;
            for (Display.Mode mode : modes) {
                if (best == null || mode.getRefreshRate() > best.getRefreshRate()) {
                    best = mode;
                }
            }
            if (best != null) {
                WindowManager.LayoutParams params = getWindow().getAttributes();
                params.preferredDisplayModeId = best.getModeId();
                getWindow().setAttributes(params);
            }
        } catch (Exception ignored) {
            // 个别机型不支持时静默回退系统默认刷新率
        }
    }
}
