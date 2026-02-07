package com.portfolio.service;

import com.portfolio.model.UISettings;
import com.portfolio.model.User;
import com.portfolio.repository.UISettingsRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

class UISettingsServiceTest {

    private UISettingsRepository uiSettingsRepository;
    private UISettingsService uiSettingsService;

    @BeforeEach
    void setup() {
        uiSettingsRepository = Mockito.mock(UISettingsRepository.class);
        uiSettingsService = new UISettingsService(uiSettingsRepository);
    }

    @Test
    void getSettings_createsDefaultWhenMissing() {
        User user = new User();
        user.setId(1L);

        when(uiSettingsRepository.findByUser(user)).thenReturn(Optional.empty());
        when(uiSettingsRepository.save(Mockito.any(UISettings.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UISettings settings = uiSettingsService.getSettings(user);

        assertEquals("light", settings.getTheme());
        assertEquals("default", settings.getLayout());
    }
}
