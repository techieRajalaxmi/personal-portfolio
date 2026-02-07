package com.portfolio.service;

import com.portfolio.model.UISettings;
import com.portfolio.model.User;
import com.portfolio.repository.UISettingsRepository;
import org.springframework.stereotype.Service;

@Service
public class UISettingsService {
    private final UISettingsRepository uiSettingsRepository;

    public UISettingsService(UISettingsRepository uiSettingsRepository) {
        this.uiSettingsRepository = uiSettingsRepository;
    }

    public UISettings getSettings(User user) {
        return uiSettingsRepository.findByUser(user)
            .orElseGet(() -> {
                UISettings settings = new UISettings();
                settings.setUser(user);
                settings.setTheme("light");
                settings.setLayout("default");
                settings.setNavbarStyle("primary");
                settings.setSidebarStyle("default");
                settings.setFooterStyle("minimal");
                settings.setButtonStyle("rounded");
                return uiSettingsRepository.save(settings);
            });
    }

    public UISettings updateSettings(User user, UISettings request) {
        UISettings existing = getSettings(user);
        existing.setTheme(request.getTheme());
        existing.setAnimationsEnabled(request.isAnimationsEnabled());
        existing.setLayout(request.getLayout());
        existing.setNavbarStyle(request.getNavbarStyle());
        existing.setSidebarStyle(request.getSidebarStyle());
        existing.setFooterStyle(request.getFooterStyle());
        existing.setButtonStyle(request.getButtonStyle());
        return uiSettingsRepository.save(existing);
    }
}
